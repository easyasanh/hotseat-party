import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Flame,
  Crown,
  Users,
  Play,
  ArrowRight,
  RotateCcw,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Check,
  Clock,
  Sparkles,
  Trophy,
  LogOut,
  X,
} from 'lucide-react';
import { HostNetwork, generateRoomCode } from '../net/hostNet';
import { loadLobbyLaunchSettings } from '../net/lobbyHandoff';
import {
  createInitialState,
  addOrReconnectPlayer,
  markPlayerDisconnected,
  kickPlayer,
  updateSettings,
  startGame,
  submitVote,
  revealRound,
  nextRound,
  returnToLobbyState,
  buildPlayerView,
  getRankedPlayers,
} from '../game/engine';
import { PACK_META } from '../data/prompts';
import { getStrings } from '../i18n/strings';
import { sfx } from '../audio/sfx';

const ROUND_OPTIONS = [5, 8, 10, 15, 20];
const TIMER_OPTIONS = [0, 15, 20, 25, 30, 45];
const PACK_OPTIONS = ['all', 'family', 'chaos', 'deep'];

function getInitials(name) {
  const parts = (name || '?').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (name || '?').slice(0, 2).toUpperCase();
}

export default function HostView({
  initialRoomCode,
  fromLobby,
  isEmbedded = false,
  lang,
  onLangChange,
  onBack,
}) {
  const [roomCode] = useState(() =>
    initialRoomCode ? initialRoomCode.toUpperCase() : generateRoomCode()
  );
  const [gameState, setGameState] = useState(() => createInitialState(roomCode));
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [barsAnimated, setBarsAnimated] = useState(false);
  const [returning, setReturning] = useState(false);

  const netRef = useRef(null);
  const stateRef = useRef(gameState);
  const lastTickSecRef = useRef(null);
  const prevVotesRef = useRef({});
  const awardedMatchRef = useRef(null);

  stateRef.current = gameState;
  const t = getStrings(lang);

  const joinUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?room=${roomCode}&lang=${lang}`
      : `https://boardroomarcade.com/?room=${roomCode}`;

  const displayUrl = 'boardroomarcade.com';

  // Generate QR code whenever roomCode or lang changes (standalone only)
  useEffect(() => {
    if (isEmbedded) return;
    QRCode.toDataURL(joinUrl, {
      width: 240,
      margin: 1,
      color: { dark: '#111312', light: '#f4ebd9' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [joinUrl, isEmbedded]);

  // Load lobby launch settings if launched from Party Hub
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const autoStartedRef = useRef(false);
  const expectedPlayers = useMemo(() => {
    if (typeof window === 'undefined') return 0;
    return Number(new URLSearchParams(window.location.search).get('expected')) || 0;
  }, []);

  useEffect(() => {
    let active = true;
    loadLobbyLaunchSettings(roomCode)
      .then((launchSettings) => {
        if (!active) return;
        if (launchSettings) {
          const patch = {};
          if (typeof launchSettings.rounds === 'number' && launchSettings.rounds >= 3) {
            patch.rounds = launchSettings.rounds;
          }
          if (launchSettings.pack && PACK_OPTIONS.includes(launchSettings.pack)) {
            patch.pack = launchSettings.pack;
          }
          if (
            typeof launchSettings.voteSeconds === 'number' &&
            (launchSettings.voteSeconds === 0 || launchSettings.voteSeconds >= 10)
          ) {
            patch.voteSeconds = launchSettings.voteSeconds;
          }
          if (typeof launchSettings.showVoterBreakdown === 'boolean') {
            patch.showVoterBreakdown = launchSettings.showVoterBreakdown;
          }
          if (Object.keys(patch).length > 0) {
            setGameState((prev) => updateSettings(prev, patch));
          }
        }
        setSettingsLoaded(true);
      })
      .catch(() => {
        if (active) setSettingsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [roomCode]);

  useEffect(() => {
    if (!isEmbedded || !settingsLoaded || autoStartedRef.current || gameState.phase !== 'LOBBY') return undefined;
    const minNeeded = Math.max(2, expectedPlayers);
    if (gameState.players.length < minNeeded) return undefined;
    const timer = setTimeout(() => {
      if (autoStartedRef.current || stateRef.current.phase !== 'LOBBY') return;
      autoStartedRef.current = true;
      sfx.playVoteIn();
      setGameState((prev) => startGame(prev));
    }, 850);
    return () => clearTimeout(timer);
  }, [isEmbedded, settingsLoaded, expectedPlayers, gameState.phase, gameState.players.length]);

  // Initialize HostNetwork (pure state transitions inside setGameState; side effects live in useEffects!)
  useEffect(() => {
    const net = new HostNetwork({
      roomCode,
      onReady: () => {},
      onError: () => {},
      onPlayerMessage: (playerId, msg) => {
        if (!playerId || !msg) return;
        if (msg.type === 'JOIN') {
          setGameState((prev) =>
            addOrReconnectPlayer(prev, {
              playerId,
              name: msg.name,
              color: msg.color,
            })
          );
        } else if (msg.type === 'ACTION' && msg.action === 'VOTE') {
          const targetId = msg.payload?.targetId;
          setGameState((prev) => submitVote(prev, playerId, targetId).state);
        }
      },
      onPlayerDisconnect: (playerId) => {
        setGameState((prev) => markPlayerDisconnected(prev, playerId));
      },
    });

    netRef.current = net;
    return () => {
      net.destroy();
      netRef.current = null;
    };
  }, [roomCode]);

  // Play vote-in chime whenever a vote is newly cast or changed during VOTING
  useEffect(() => {
    if (gameState.phase !== 'VOTING') {
      prevVotesRef.current = {};
      return;
    }
    const prevVotes = prevVotesRef.current || {};
    const curVotes = gameState.votes || {};
    const didChange = Object.keys(curVotes).some((pid) => curVotes[pid] !== prevVotes[pid]);
    prevVotesRef.current = curVotes;
    if (didChange) {
      sfx.playVoteIn();
    }
  }, [gameState.phase, gameState.votes]);

  // Auto-reveal once all eligible connected players have voted
  useEffect(() => {
    if (gameState.phase !== 'VOTING' || gameState.players.length === 0) return;
    const connected = gameState.players.filter((p) => p.connected);
    const eligible = connected.length > 0 ? connected : gameState.players;
    const allVoted =
      eligible.length > 0 && eligible.every((p) => Boolean(gameState.votes[p.id]));
    if (!allVoted) return;

    const timer = setTimeout(() => {
      sfx.playDrumrollAndPop();
      setGameState((prev) => (prev.phase === 'VOTING' ? revealRound(prev) : prev));
    }, 450);

    return () => clearTimeout(timer);
  }, [gameState.phase, gameState.votes, gameState.players]);

  // Broadcast spoiler-free player views on every state update
  useEffect(() => {
    const net = netRef.current;
    if (!net) return;
    for (const p of gameState.players) {
      net.sendToPlayer(p.id, {
        type: 'STATE',
        state: buildPlayerView(gameState, p.id),
      });
    }
  }, [gameState]);

  // Voting countdown timer + tick SFX
  useEffect(() => {
    if (gameState.phase !== 'VOTING' || !gameState.voteEndsAt) {
      setSecondsLeft(0);
      lastTickSecRef.current = null;
      return;
    }

    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((gameState.voteEndsAt - Date.now()) / 1000));
      setSecondsLeft(remaining);

      if (remaining !== lastTickSecRef.current) {
        lastTickSecRef.current = remaining;
        if (remaining > 0 && remaining <= 5) {
          sfx.playUrgentTick();
        } else if (remaining > 5 && remaining <= 10) {
          sfx.playTick();
        }
      }

      if (remaining <= 0) {
        sfx.playDrumrollAndPop();
        setGameState((prev) => (prev.phase === 'VOTING' ? revealRound(prev) : prev));
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 200);
    return () => clearInterval(interval);
  }, [gameState.phase, gameState.voteEndsAt]);

  // Trigger smooth bar animation on entering REVEAL
  useEffect(() => {
    if (gameState.phase === 'REVEAL') {
      setBarsAnimated(false);
      const id = requestAnimationFrame(() => {
        setTimeout(() => setBarsAnimated(true), 60);
      });
      return () => cancelAnimationFrame(id);
    }
    setBarsAnimated(false);
  }, [gameState.phase, gameState.roundIndex]);

  // Fanfare + Trophy Board Wiring (HARIZ_AWARD_POINTS [3, 2, 1] once per match) on GAME_OVER
  useEffect(() => {
    if (gameState.phase !== 'GAME_OVER') return;
    sfx.playFanfare();
    if (gameState.players.length === 0) return;

    const matchId = gameState.matchId || `hotseat_${roomCode}_${gameState.prompts.length}`;
    if (awardedMatchRef.current === matchId) return;
    awardedMatchRef.current = matchId;

    const ranked = getRankedPlayers(gameState.players);
    const trophyScale = [3, 2, 1];
    const topScore = ranked[0]?.score ?? 0;
    const entries = ranked
      .map((p, idx) => ({
        name: p.name,
        color: p.color,
        points: trophyScale[idx] || 0,
        win: idx === 0 || (topScore > 0 && p.score === topScore),
      }))
      .filter((e) => e.points > 0);

    if (typeof window !== 'undefined' && window.self !== window.top && entries.length > 0) {
      window.parent.postMessage({ type: 'HARIZ_AWARD_POINTS', matchId, entries }, '*');
    }
  }, [gameState.phase, gameState.matchId, gameState.players, gameState.prompts.length, roomCode]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sfx.setEnabled(next);
  };

  const handleStart = () => {
    if (gameState.players.length < 2) return;
    sfx.playVoteIn();
    setGameState((prev) => startGame(prev));
  };

  const handleRevealNow = () => {
    sfx.playDrumrollAndPop();
    setGameState((prev) => revealRound(prev));
  };

  const handleNext = () => {
    setGameState((prev) => nextRound(prev));
  };

  const handlePlayAgain = () => {
    sfx.playVoteIn();
    setGameState((prev) => startGame(prev));
  };

  const handleBackToSettings = () => {
    setGameState((prev) => returnToLobbyState(prev));
  };

  const handleKick = (pid) => {
    netRef.current?.kickPlayer(pid);
    setGameState((prev) => kickPlayer(prev, pid));
  };

  const handleSwitchGameLobby = async () => {
    if (returning) return;
    setReturning(true);
    const playerIds = stateRef.current.players.map((p) => p.id);
    if (netRef.current) {
      await netRef.current.returnAllToLobby(playerIds, lang);
    } else {
      onBack?.();
    }
  };

  const currentPrompt = gameState.prompts[gameState.roundIndex];
  const connectedPlayers = gameState.players.filter((p) => p.connected);
  const totalVoters =
    connectedPlayers.length > 0 ? connectedPlayers.length : gameState.players.length;
  const votedCount = Object.keys(gameState.votes).length;
  const rankedPlayers = getRankedPlayers(gameState.players);

  const hasTimer = gameState.settings.voteSeconds > 0 && Boolean(gameState.voteEndsAt);
  const timerPct = hasTimer
    ? Math.min(100, Math.max(0, (secondsLeft / gameState.settings.voteSeconds) * 100))
    : 0;

  const majorityScorers =
    gameState.phase === 'REVEAL' && gameState.lastReveal
      ? gameState.players.filter((p) => gameState.lastReveal.roundDeltas[p.id]?.matched)
      : [];

  return (
    <div className="host-shell">
      {/* Top Bar */}
      <header className="host-topbar">
        <div className="host-brand">
          <div className="brand-logo-icon">
            <Flame size={22} />
          </div>
          <span className="brand-name">HOTSEAT</span>
          <div className="room-code-pill">
            <span className="pill-label">{t.roomCode}</span>
            <span className="pill-code">{roomCode}</span>
          </div>
          {gameState.phase !== 'LOBBY' && gameState.phase !== 'GAME_OVER' && (
            <div className="round-pill">
              {t.roundOf(gameState.roundIndex + 1, gameState.prompts.length)}
            </div>
          )}
        </div>

        <div className="host-actions">
          {!isEmbedded && (
            <div className="lang-switch">
              <button
                className={`lang-pill ${lang === 'en' ? 'active' : ''}`}
                onClick={() => onLangChange('en')}
              >
                EN
              </button>
              <button
                className={`lang-pill ${lang === 'fr' ? 'active' : ''}`}
                onClick={() => onLangChange('fr')}
              >
                FR
              </button>
            </div>
          )}

          <button
            className="icon-btn"
            onClick={toggleSound}
            title={soundEnabled ? t.soundOn : t.soundOff}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {!isEmbedded && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={fromLobby ? handleSwitchGameLobby : onBack}
              disabled={returning}
            >
              <LogOut size={15} />
              <span>{returning ? t.returningToLobby : fromLobby ? t.switchGameLobby : t.back}</span>
            </button>
          )}
        </div>
      </header>

      {/* ==================== LOBBY PHASE ==================== */}
      {gameState.phase === 'LOBBY' && (
        <main
          className="host-lobby"
          style={isEmbedded ? { gridTemplateColumns: '1fr', maxWidth: 680, margin: '0 auto', width: '100%' } : undefined}
        >
          {!isEmbedded && (
          <section className="lobby-left">
            {!isEmbedded && (
              <div className="qr-card">
                <div className="qr-frame">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="Join QR Code" />
                  ) : (
                    <div className="qr-placeholder" />
                  )}
                </div>
                <div className="qr-meta">
                  <div className="qr-hint">{t.scanToJoin}</div>
                  <div className="qr-url">{displayUrl}</div>
                  <div className="qr-big-code">{roomCode}</div>
                </div>
              </div>
            )}

            <div className="settings-card">
              <h3 className="section-title">{t.gameSettings}</h3>

              <div className="setting-group">
                <label>{t.promptPack}</label>
                <div className="chip-row">
                  {PACK_OPTIONS.map((pk) => {
                    const meta = PACK_META[pk];
                    return (
                      <button
                        key={pk}
                        className={`choice-chip ${gameState.settings.pack === pk ? 'active' : ''}`}
                        onClick={() => setGameState((prev) => updateSettings(prev, { pack: pk }))}
                      >
                        <span>{meta.emoji}</span>
                        <span>{lang === 'fr' ? meta.fr : meta.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="setting-row-two">
                <div className="setting-group">
                  <label>{t.roundsLabel}</label>
                  <div className="chip-row">
                    {ROUND_OPTIONS.map((r) => (
                      <button
                        key={r}
                        className={`choice-chip compact ${
                          gameState.settings.rounds === r ? 'active' : ''
                        }`}
                        onClick={() => setGameState((prev) => updateSettings(prev, { rounds: r }))}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-group">
                  <label>{t.voteTimerLabel}</label>
                  <div className="chip-row">
                    {TIMER_OPTIONS.map((sec) => (
                      <button
                        key={sec}
                        className={`choice-chip compact ${
                          gameState.settings.voteSeconds === sec ? 'active' : ''
                        }`}
                        onClick={() =>
                          setGameState((prev) => updateSettings(prev, { voteSeconds: sec }))
                        }
                      >
                        {sec === 0 ? t.timerOff : `${sec}s`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="setting-toggle-row">
                <span>{t.showVotersLabel}</span>
                <button
                  className={`toggle-pill ${gameState.settings.showVoterBreakdown ? 'on' : ''}`}
                  onClick={() =>
                    setGameState((prev) =>
                      updateSettings(prev, {
                        showVoterBreakdown: !prev.settings.showVoterBreakdown,
                      })
                    )
                  }
                >
                  {gameState.settings.showVoterBreakdown ? (
                    <Eye size={15} />
                  ) : (
                    <EyeOff size={15} />
                  )}
                  <span>{gameState.settings.showVoterBreakdown ? t.on : t.off}</span>
                </button>
              </div>
            </div>
          </section>
          )}

          <section className="lobby-right">
            <div className="players-panel">
              <div className="players-panel-head">
                <h3 className="section-title">
                  <Users size={18} /> {t.playersJoined} ({gameState.players.length}/12)
                </h3>
              </div>

              {gameState.players.length === 0 ? (
                <div className="empty-players">
                  <Flame size={38} className="empty-flame" />
                  <p>{t.waitingForPlayers}</p>
                </div>
              ) : (
                <div className="player-grid">
                  {gameState.players.map((p) => (
                    <div
                      key={p.id}
                      className={`player-chip ${p.connected ? '' : 'offline'}`}
                      style={{ '--pcolor': p.color }}
                    >
                      <div className="avatar-dot" style={{ background: p.color }}>
                        {getInitials(p.name)}
                      </div>
                      <span className="player-chip-name">{p.name}</span>
                      <button
                        className="kick-btn"
                        title={t.kick}
                        onClick={() => handleKick(p.id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="lobby-cta">
                {gameState.players.length < 2 && (
                  <p className="min-hint">{t.minPlayersHint}</p>
                )}
                <button
                  className="btn btn-primary btn-xl"
                  disabled={gameState.players.length < 2}
                  onClick={handleStart}
                >
                  <Play size={20} />
                  <span>{t.startGame}</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== VOTING PHASE ==================== */}
      {gameState.phase === 'VOTING' && currentPrompt && (
        <main className="host-stage">
          {hasTimer && (
            <div className="timer-bar-wrap">
              <div
                className={`timer-bar-fill ${secondsLeft <= 5 ? 'urgent' : ''}`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          )}

          <div className="stage-meta-row">
            <div className="pack-tag">
              <span>{PACK_META[currentPrompt.pack]?.emoji}</span>
              <span>
                {lang === 'fr'
                  ? PACK_META[currentPrompt.pack]?.fr
                  : PACK_META[currentPrompt.pack]?.en}
              </span>
            </div>

            {hasTimer && (
              <div className={`countdown-badge ${secondsLeft <= 5 ? 'urgent' : ''}`}>
                <Clock size={18} />
                <span>{secondsLeft}s</span>
              </div>
            )}

            <div className="voted-counter-pill">
              <Check size={16} />
              <span>{t.votedCount(votedCount, totalVoters)}</span>
            </div>
          </div>

          <div className="prompt-hero-card">
            <div className="prompt-hero-text">
              {lang === 'fr' ? currentPrompt.fr : currentPrompt.en}
            </div>
            <div className="prompt-hero-sub">{t.secretVoting}</div>
          </div>

          <div className="voter-status-strip">
            {gameState.players.map((p) => {
              const hasVoted = Boolean(gameState.votes[p.id]);
              return (
                <div
                  key={p.id}
                  className={`voter-pill ${hasVoted ? 'voted' : ''} ${
                    !p.connected ? 'offline' : ''
                  }`}
                >
                  <span className="avatar-mini" style={{ background: p.color }}>
                    {hasVoted ? <Check size={14} strokeWidth={3} /> : getInitials(p.name)}
                  </span>
                  <span>{p.name}</span>
                </div>
              );
            })}
          </div>

          <div className="stage-bottom-bar">
            <button className="btn btn-secondary" onClick={handleRevealNow}>
              <span>{t.revealNow}</span>
            </button>
          </div>
        </main>
      )}

      {/* ==================== REVEAL PHASE (2-COLUMN FIT) ==================== */}
      {gameState.phase === 'REVEAL' && gameState.lastReveal && (
        <main className="host-reveal">
          <div className="reveal-prompt-mini">
            {lang === 'fr' ? gameState.lastReveal.prompt?.fr : gameState.lastReveal.prompt?.en}
          </div>

          <div className="reveal-two-col">
            <div className="reveal-left-col">
              {/* Hot Seat Winner Spotlight */}
              {gameState.lastReveal.winnerIds.length === 0 ? (
                <div className="hotseat-spotlight empty">
                  <h2>{t.noVotesCast}</h2>
                </div>
              ) : (
                <div className="hotseat-spotlight">
                  <div className="spotlight-badge">
                    <Flame size={16} />
                    <span>
                      {gameState.lastReveal.winnerIds.length > 1
                        ? t.tiedHotSeat
                        : t.inTheHotSeat}
                    </span>
                    <Crown size={16} />
                  </div>

                  <div className="spotlight-winners">
                    {gameState.lastReveal.winnerIds.map((wid) => {
                      const p = gameState.players.find((pl) => pl.id === wid);
                      if (!p) return null;
                      return (
                        <div
                          key={wid}
                          className="winner-hero-chip"
                          style={{ '--pcolor': p.color }}
                        >
                          <div className="winner-avatar" style={{ background: p.color }}>
                            <Crown size={20} className="winner-crown-float" />
                            {getInitials(p.name)}
                          </div>
                          <span className="winner-name">{p.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Majority Scorers Strip */}
              {majorityScorers.length > 0 && (
                <div className="majority-strip">
                  <span className="majority-label">
                    <Sparkles size={15} /> {t.majorityWinners}:
                  </span>
                  <div className="majority-chips">
                    {majorityScorers.map((p) => {
                      const d = gameState.lastReveal.roundDeltas[p.id];
                      return (
                        <span key={p.id} className="score-chip">
                          <span className="dot" style={{ background: p.color }} />
                          <span>{p.name}</span>
                          <span className="score-plus">+{d.points}</span>
                          {d.bonus > 0 && <span className="streak-tag">🔥 {d.newStreak}x</span>}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Animated Live Bar Chart */}
            <div className="reveal-chart-card">
              <div className="reveal-chart-head">
                <span className="chart-title">
                  {gameState.lastReveal.totalVotes}{' '}
                  {t.votesWord(gameState.lastReveal.totalVotes)}
                </span>
                <button
                  className={`toggle-pill small ${
                    gameState.settings.showVoterBreakdown ? 'on' : ''
                  }`}
                  onClick={() =>
                    setGameState((prev) =>
                      updateSettings(prev, {
                        showVoterBreakdown: !prev.settings.showVoterBreakdown,
                      })
                    )
                  }
                >
                  {gameState.settings.showVoterBreakdown ? (
                    <Eye size={14} />
                  ) : (
                    <EyeOff size={14} />
                  )}
                  <span>{t.showVotersLabel}</span>
                </button>
              </div>

              <div className="bar-chart">
                {gameState.lastReveal.tally
                  .filter((row) => row.count > 0)
                  .map((row) => {
                    const isWinner = gameState.lastReveal.winnerIds.includes(row.playerId);
                    return (
                      <div
                        key={row.playerId}
                        className={`bar-row ${isWinner ? 'is-winner' : ''}`}
                      >
                        <div className="bar-row-top">
                          <div className="bar-label">
                            <span className="avatar-mini" style={{ background: row.color }}>
                              {getInitials(row.name)}
                            </span>
                            <span className="bar-player-name">{row.name}</span>
                            {isWinner && <Flame size={15} className="inline-flame" />}
                          </div>
                          <div className="bar-stats">
                            <span className="bar-pct">{row.pct}%</span>
                            <span className="bar-count">
                              ({row.count} {t.votesWord(row.count)})
                            </span>
                          </div>
                        </div>

                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{
                              width: barsAnimated ? `${Math.max(row.pct, 4)}%` : '0%',
                            }}
                          />
                        </div>

                        {gameState.settings.showVoterBreakdown && row.voters.length > 0 && (
                          <div className="voter-tags">
                            <span className="voter-tags-label">{t.votedBy}:</span>
                            {row.voters.map((v) => (
                              <span
                                key={v.id}
                                className="voter-tag"
                                style={{ borderColor: v.color }}
                              >
                                <span className="dot" style={{ background: v.color }} />
                                {v.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          <div className="stage-bottom-bar">
            <button className="btn btn-primary btn-lg" onClick={handleNext}>
              <span>
                {gameState.roundIndex + 1 >= gameState.prompts.length
                  ? t.seeFinalResults
                  : t.nextPrompt}
              </span>
              <ArrowRight size={19} />
            </button>
          </div>
        </main>
      )}

      {/* ==================== GAME OVER PHASE (COMPACT 722PX FIT) ==================== */}
      {gameState.phase === 'GAME_OVER' && (
        <main className="host-gameover">
          <div className="gameover-header">
            <div className="spotlight-badge">
              <Trophy size={16} />
              <span>{t.gameOver}</span>
            </div>
            <h1>{t.finalPodium}</h1>
          </div>

          <div className="gameover-body-grid">
            <div className="gameover-podium-panel">
              {/* Top 3 Podium */}
              <div className="podium-row">
                {[1, 0, 2].map((rankIdx) => {
                  const p = rankedPlayers[rankIdx];
                  if (!p) return null;
                  const place = rankIdx + 1;
                  return (
                    <div key={p.id} className={`podium-col place-${place}`}>
                      <div className="podium-avatar" style={{ background: p.color }}>
                        {place === 1 && <Crown size={20} className="winner-crown-float" />}
                        {getInitials(p.name)}
                      </div>
                      <div className="podium-name">{p.name}</div>
                      <div className="podium-score">
                        {p.score} {t.pts}
                      </div>
                      <div className="podium-block">#{place}</div>
                    </div>
                  );
                })}
              </div>

              {/* Full Leaderboard */}
              {rankedPlayers.length > 3 && (
                <div className="full-standings">
                  {rankedPlayers.slice(3).map((p, i) => (
                    <div key={p.id} className="standing-row">
                      <span className="standing-rank">#{i + 4}</span>
                      <span className="avatar-mini" style={{ background: p.color }}>
                        {getInitials(p.name)}
                      </span>
                      <span className="standing-name">{p.name}</span>
                      <span className="standing-score">
                        {p.score} {t.pts}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Superlative Awards */}
            {gameState.awards.length > 0 && (
              <section className="awards-section">
                <h3 className="section-title centered">{t.superlatives}</h3>
                <div className="awards-grid">
                  {gameState.awards.map((aw) => {
                    const title =
                      aw.key === 'hotSeatMagnet'
                        ? t.awardHotSeatMagnet
                        : aw.key === 'streak'
                        ? t.awardStreak
                        : t.awardUntouchable;
                    const desc =
                      aw.key === 'hotSeatMagnet'
                        ? t.awardHotSeatMagnetDesc(aw.value)
                        : aw.key === 'streak'
                        ? t.awardStreakDesc(aw.value)
                        : t.awardUntouchableDesc(aw.value);

                    return (
                      <div key={aw.key} className="award-card">
                        <div className="award-emoji">{aw.emoji}</div>
                        <div className="award-title">{title}</div>
                        <div className="award-winner">
                          <span
                            className="avatar-mini"
                            style={{ background: aw.player.color }}
                          >
                            {getInitials(aw.player.name)}
                          </span>
                          <span>{aw.player.name}</span>
                        </div>
                        <div className="award-desc">{desc}</div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          <div className="gameover-actions">
            <button className="btn btn-primary btn-lg" onClick={handlePlayAgain}>
              <RotateCcw size={18} />
              <span>{t.playAgain}</span>
            </button>
            <button className="btn btn-secondary btn-lg" onClick={handleBackToSettings}>
              <span>{t.gameSettings}</span>
            </button>
            {!isEmbedded && (
              <button
                className="btn btn-ghost btn-lg"
                onClick={handleSwitchGameLobby}
                disabled={returning}
              >
                <LogOut size={18} />
                <span>{returning ? t.returningToLobby : t.switchGameLobby}</span>
              </button>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
