import { drawPrompts } from '../data/prompts';

export const PLAYER_COLORS = [
  '#f97316', // ember orange
  '#ef4444', // crimson
  '#ec4899', // hot pink
  '#a855f7', // violet
  '#6366f1', // indigo
  '#3b82f6', // electric blue
  '#06b6d4', // cyan
  '#10b981', // emerald
  '#84cc16', // lime
  '#eab308', // gold
  '#f43f5e', // rose
  '#14b8a6', // teal
];

export const DEFAULT_SETTINGS = {
  rounds: 10,
  pack: 'all',
  voteSeconds: 25,
  showVoterBreakdown: true,
};

export function createInitialState(roomCode, settingsOverrides = {}) {
  return {
    roomCode,
    matchId: null,
    phase: 'LOBBY', // LOBBY | VOTING | REVEAL | GAME_OVER
    settings: {
      ...DEFAULT_SETTINGS,
      ...settingsOverrides,
    },
    players: [],
    prompts: [],
    roundIndex: 0,
    voteEndsAt: null,
    votes: {}, // { [voterId]: targetPlayerId }
    lastReveal: null,
    awards: [],
  };
}

export function addOrReconnectPlayer(state, { playerId, name, color }) {
  const cleanName = (name || 'Player').trim().slice(0, 18) || 'Player';
  const existing = state.players.find((p) => p.id === playerId);
  if (existing) {
    return {
      ...state,
      players: state.players.map((p) =>
        p.id === playerId
          ? {
              ...p,
              name: cleanName,
              color: color || p.color,
              connected: true,
            }
          : p
      ),
    };
  }

  // Cap at 12 players
  if (state.players.length >= 12) return state;

  const usedColors = new Set(state.players.map((p) => p.color));
  const fallbackColor =
    PLAYER_COLORS.find((c) => !usedColors.has(c)) ||
    PLAYER_COLORS[state.players.length % PLAYER_COLORS.length];

  const newPlayer = {
    id: playerId,
    name: cleanName,
    color: color || fallbackColor,
    connected: true,
    score: 0,
    streak: 0,
    maxStreak: 0,
    votesReceived: 0,
    hotSeatWins: 0,
    majorityMatches: 0,
  };

  return {
    ...state,
    players: [...state.players, newPlayer],
  };
}

export function markPlayerDisconnected(state, playerId) {
  return {
    ...state,
    players: state.players.map((p) =>
      p.id === playerId ? { ...p, connected: false } : p
    ),
  };
}

export function kickPlayer(state, playerId) {
  const nextVotes = { ...state.votes };
  delete nextVotes[playerId];
  return {
    ...state,
    players: state.players.filter((p) => p.id !== playerId),
    votes: nextVotes,
  };
}

export function updateSettings(state, patch) {
  return {
    ...state,
    settings: {
      ...state.settings,
      ...patch,
    },
  };
}

export function startGame(state) {
  if (state.players.length < 2) return state;
  const { rounds, pack, voteSeconds } = state.settings;
  const prompts = drawPrompts(pack, rounds);
  const resetPlayers = state.players.map((p) => ({
    ...p,
    score: 0,
    streak: 0,
    maxStreak: 0,
    votesReceived: 0,
    hotSeatWins: 0,
    majorityMatches: 0,
  }));

  return {
    ...state,
    matchId: `${state.roomCode}_hs_${Date.now()}`,
    phase: 'VOTING',
    players: resetPlayers,
    prompts,
    roundIndex: 0,
    voteEndsAt: voteSeconds > 0 ? Date.now() + voteSeconds * 1000 : null,
    votes: {},
    lastReveal: null,
    awards: [],
  };
}

export function submitVote(state, voterId, targetId) {
  if (state.phase !== 'VOTING') return { state, allVoted: false, changed: false };
  const voterExists = state.players.some((p) => p.id === voterId);
  const targetExists = state.players.some((p) => p.id === targetId);
  if (!voterExists || !targetExists) return { state, allVoted: false, changed: false };

  const prevVote = state.votes[voterId];
  const nextVotes = {
    ...state.votes,
    [voterId]: targetId,
  };

  const connectedPlayers = state.players.filter((p) => p.connected);
  const eligible = connectedPlayers.length > 0 ? connectedPlayers : state.players;
  const allVoted = eligible.every((p) => Boolean(nextVotes[p.id]));

  return {
    state: {
      ...state,
      votes: nextVotes,
    },
    allVoted,
    changed: prevVote !== targetId,
  };
}

export function revealRound(state) {
  if (state.phase !== 'VOTING') return state;

  const tallyMap = {};
  for (const p of state.players) {
    tallyMap[p.id] = {
      playerId: p.id,
      name: p.name,
      color: p.color,
      count: 0,
      voters: [],
    };
  }

  let totalVotes = 0;
  for (const [voterId, targetId] of Object.entries(state.votes)) {
    const voter = state.players.find((p) => p.id === voterId);
    if (voter && tallyMap[targetId]) {
      tallyMap[targetId].count += 1;
      tallyMap[targetId].voters.push({
        id: voter.id,
        name: voter.name,
        color: voter.color,
      });
      totalVotes += 1;
    }
  }

  const tally = Object.values(tallyMap)
    .map((entry) => ({
      ...entry,
      pct: totalVotes > 0 ? Math.round((entry.count / totalVotes) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const maxVotes = tally.length > 0 ? tally[0].count : 0;
  const winnerIds =
    maxVotes > 0 ? tally.filter((t) => t.count === maxVotes).map((t) => t.playerId) : [];
  const winnerSet = new Set(winnerIds);
  // Require at least 2 matching votes whenever 3+ votes are cast so a 1-1-1 split awards zero majority points
  const hasMajorityConsensus = maxVotes > 0 && (totalVotes < 3 || maxVotes >= 2);

  const roundDeltas = {};
  const updatedPlayers = state.players.map((p) => {
    const receivedThisRound = tallyMap[p.id]?.count || 0;
    const isHotSeatWinner = winnerSet.has(p.id);
    const votedFor = state.votes[p.id];
    const matched = Boolean(hasMajorityConsensus && votedFor && winnerSet.has(votedFor));

    let points = 0;
    let bonus = 0;
    let newStreak = 0;

    if (matched) {
      newStreak = p.streak + 1;
      points = 100;
      if (newStreak >= 2) {
        bonus = 50;
        points += bonus;
      }
    } else {
      newStreak = 0;
    }

    roundDeltas[p.id] = {
      points,
      bonus,
      matched,
      newStreak,
      votedFor: votedFor || null,
      isHotSeatWinner,
    };

    return {
      ...p,
      score: p.score + points,
      streak: newStreak,
      maxStreak: Math.max(p.maxStreak, newStreak),
      votesReceived: p.votesReceived + receivedThisRound,
      hotSeatWins: p.hotSeatWins + (isHotSeatWinner ? 1 : 0),
      majorityMatches: p.majorityMatches + (matched ? 1 : 0),
    };
  });

  return {
    ...state,
    phase: 'REVEAL',
    players: updatedPlayers,
    voteEndsAt: null,
    lastReveal: {
      prompt: state.prompts[state.roundIndex],
      totalVotes,
      maxVotes,
      winnerIds,
      tally,
      roundDeltas,
    },
  };
}

function computeAwards(players) {
  if (!players.length) return [];
  const awards = [];

  // 1. Most Targeted / Hot Seat Magnet
  const byVotes = [...players].sort((a, b) => b.votesReceived - a.votesReceived);
  if (byVotes[0] && byVotes[0].votesReceived > 0) {
    awards.push({
      key: 'hotSeatMagnet',
      emoji: '🔥',
      player: {
        id: byVotes[0].id,
        name: byVotes[0].name,
        color: byVotes[0].color,
      },
      value: byVotes[0].votesReceived,
    });
  }

  // 2. Crowd Psychic (Longest Streak)
  const byStreak = [...players].sort((a, b) => b.maxStreak - a.maxStreak || b.score - a.score);
  if (byStreak[0] && byStreak[0].maxStreak >= 2) {
    awards.push({
      key: 'streak',
      emoji: '🔮',
      player: {
        id: byStreak[0].id,
        name: byStreak[0].name,
        color: byStreak[0].color,
      },
      value: byStreak[0].maxStreak,
    });
  }

  // 3. Teflon / Untouchable (Fewest votes received)
  const byLeastVotes = [...players].sort((a, b) => a.votesReceived - b.votesReceived);
  if (byLeastVotes[0] && byLeastVotes[0].id !== byVotes[0]?.id) {
    awards.push({
      key: 'untouchable',
      emoji: '🛡️',
      player: {
        id: byLeastVotes[0].id,
        name: byLeastVotes[0].name,
        color: byLeastVotes[0].color,
      },
      value: byLeastVotes[0].votesReceived,
    });
  }

  return awards;
}

export function nextRound(state) {
  if (state.phase !== 'REVEAL') return state;
  const nextIndex = state.roundIndex + 1;
  if (nextIndex >= state.prompts.length) {
    return {
      ...state,
      phase: 'GAME_OVER',
      voteEndsAt: null,
      awards: computeAwards(state.players),
    };
  }

  return {
    ...state,
    phase: 'VOTING',
    roundIndex: nextIndex,
    voteEndsAt:
      state.settings.voteSeconds > 0
        ? Date.now() + state.settings.voteSeconds * 1000
        : null,
    votes: {},
    lastReveal: null,
  };
}

export function returnToLobbyState(state) {
  return {
    ...state,
    matchId: null,
    phase: 'LOBBY',
    prompts: [],
    roundIndex: 0,
    voteEndsAt: null,
    votes: {},
    lastReveal: null,
    awards: [],
  };
}

export function getRankedPlayers(players) {
  return [...players].sort(
    (a, b) =>
      b.score - a.score ||
      b.majorityMatches - a.majorityMatches ||
      b.maxStreak - a.maxStreak ||
      a.name.localeCompare(b.name)
  );
}

// Spoiler-free state payload sent to an individual player's phone
export function buildPlayerView(state, playerId) {
  const me = state.players.find((p) => p.id === playerId) || null;
  const ranked = getRankedPlayers(state.players);
  const myRank = me ? ranked.findIndex((p) => p.id === playerId) + 1 : null;
  const currentPrompt = state.prompts[state.roundIndex] || null;

  const connectedPlayers = state.players.filter((p) => p.connected);
  const totalVoters = connectedPlayers.length > 0 ? connectedPlayers.length : state.players.length;
  const votedCount = Object.keys(state.votes).length;

  const view = {
    roomCode: state.roomCode,
    phase: state.phase,
    round: state.roundIndex + 1,
    totalRounds: state.prompts.length || state.settings.rounds,
    playerCount: state.players.length,
    voteEndsAt: state.voteEndsAt,
    votedCount,
    totalVoters,
    me: me
      ? {
          id: me.id,
          name: me.name,
          color: me.color,
          score: me.score,
          streak: me.streak,
          votesReceived: me.votesReceived,
          rank: myRank,
        }
      : null,
    prompt: currentPrompt,
    candidates: state.players.map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
    })),
    myVote: state.votes[playerId] || null,
    reveal: null,
    podium: null,
  };

  if (state.phase === 'REVEAL' && state.lastReveal) {
    const delta = state.lastReveal.roundDeltas[playerId] || null;
    const winners = state.lastReveal.winnerIds
      .map((wid) => state.players.find((p) => p.id === wid))
      .filter(Boolean)
      .map((p) => ({ id: p.id, name: p.name, color: p.color }));

    view.reveal = {
      winners,
      totalVotes: state.lastReveal.totalVotes,
      maxVotes: state.lastReveal.maxVotes,
      myDelta: delta,
    };
  }

  if (state.phase === 'GAME_OVER') {
    view.podium = ranked.slice(0, 3).map((p, idx) => ({
      rank: idx + 1,
      id: p.id,
      name: p.name,
      color: p.color,
      score: p.score,
    }));
  }

  return view;
}
