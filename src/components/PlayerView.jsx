import React, { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Crown,
  Check,
  Clock,
  Wifi,
  WifiOff,
  RotateCw,
  LogOut,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ClientNetwork,
  saveSession,
  loadSession,
  clearSession,
  generatePlayerId,
} from '../net/clientNet';
import { LOBBY_URL } from '../net/lobbyHandoff';
import { PLAYER_COLORS } from '../game/engine';
import { getStrings } from '../i18n/strings';

function getInitials(name) {
  const parts = (name || '?').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (name || '?').slice(0, 2).toUpperCase();
}

export default function PlayerView({
  initialRoomCode,
  initialPid,
  initialName,
  initialColor,
  fromLobby,
  lang,
  onLangChange,
  onBack,
}) {
  const saved = loadSession();

  const [roomInput, setRoomInput] = useState(() => initialRoomCode || saved?.roomCode || '');
  const [nameInput, setNameInput] = useState(() => initialName || saved?.name || '');
  const [colorInput, setColorInput] = useState(
    () =>
      initialColor ||
      saved?.color ||
      PLAYER_COLORS[Math.floor(Math.random() * PLAYER_COLORS.length)]
  );

  const [joinedInfo, setJoinedInfo] = useState(() => {
    const code = (initialRoomCode || '').toUpperCase().trim();
    if (code && initialName) {
      return {
        roomCode: code,
        playerId: initialPid || saved?.playerId || generatePlayerId(),
        name: initialName,
        color: initialColor || saved?.color || PLAYER_COLORS[0],
      };
    }
    if (code && saved && saved.roomCode === code && saved.name) {
      return {
        roomCode: code,
        playerId: initialPid || saved.playerId || generatePlayerId(),
        name: saved.name,
        color: initialColor || saved.color || PLAYER_COLORS[0],
      };
    }
    return null;
  });

  const [status, setStatus] = useState('connecting');
  const [viewState, setViewState] = useState(null);
  const [kicked, setKicked] = useState(false);
  const [changingVote, setChangingVote] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const netRef = useRef(null);
  const langRef = useRef(lang);
  langRef.current = lang;
  const t = getStrings(lang);

  // Connect ClientNetwork when joinedInfo is set
  useEffect(() => {
    if (!joinedInfo) return;

    saveSession(joinedInfo);
    setKicked(false);

    const net = new ClientNetwork({
      roomCode: joinedInfo.roomCode,
      playerId: joinedInfo.playerId,
      name: joinedInfo.name,
      color: joinedInfo.color,
      fromLobby,
      onStatusChange: (nextStatus) => setStatus(nextStatus),
      onState: (nextState) => setViewState(nextState),
      onKicked: () => {
        setKicked(true);
        setJoinedInfo(null);
        setViewState(null);
      },
      onReturnLobby: () => {
        if (window.location.search.includes('embed=1') || window.parent !== window) {
          window.parent.postMessage({ type: 'HARIZ_RETURN_LOBBY' }, '*');
          return;
        }
        const target = `${LOBBY_URL}/?room=${encodeURIComponent(
          joinedInfo.roomCode
        )}&pid=${encodeURIComponent(joinedInfo.playerId)}&name=${encodeURIComponent(
          joinedInfo.name
        )}&color=${encodeURIComponent(joinedInfo.color)}&lang=${encodeURIComponent(langRef.current)}`;
        window.location.href = target;
      },
    });

    netRef.current = net;
    return () => {
      net.destroy();
      netRef.current = null;
    };
  }, [joinedInfo, fromLobby]);

  // Reset changingVote when round or phase changes
  useEffect(() => {
    setChangingVote(false);
  }, [viewState?.phase, viewState?.round]);

  // Countdown display on phone
  useEffect(() => {
    if (viewState?.phase !== 'VOTING' || !viewState?.voteEndsAt) {
      setSecondsLeft(0);
      return;
    }
    const tick = () => {
      setSecondsLeft(Math.max(0, Math.ceil((viewState.voteEndsAt - Date.now()) / 1000)));
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [viewState?.phase, viewState?.voteEndsAt]);

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    const code = roomInput.toUpperCase().trim().slice(0, 4);
    const name = nameInput.trim().slice(0, 18);
    if (code.length < 4 || !name) return;

    const pid =
      saved && saved.roomCode === code && saved.playerId
        ? saved.playerId
        : generatePlayerId();

    setJoinedInfo({
      roomCode: code,
      playerId: pid,
      name,
      color: colorInput,
    });
  };

  const handleVote = (targetId) => {
    if (!netRef.current) return;
    netRef.current.sendAction('VOTE', { targetId });
    setChangingVote(false);
  };

  const handleLeave = () => {
    clearSession();
    netRef.current?.destroy();
    setJoinedInfo(null);
    setViewState(null);
    onBack?.();
  };

  // ==================== JOIN FORM ====================
  if (!joinedInfo) {
    return (
      <div className="phone-shell">
        <header className="phone-topbar">
          <div className="phone-brand">
            <Flame size={20} className="inline-flame" />
            <span>HOTSEAT</span>
          </div>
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
        </header>

        <main className="phone-center">
          {kicked && <div className="notice-banner error">{t.kickedMsg}</div>}

          <form className="join-card" onSubmit={handleJoinSubmit}>
            <h2>{t.joinOnPhone}</h2>

            <div className="field">
              <label>{t.enterRoomCode}</label>
              <input
                type="text"
                maxLength={4}
                value={roomInput}
                onChange={(e) => setRoomInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                className="code-input"
                autoComplete="off"
                required
              />
            </div>

            <div className="field">
              <label>{t.yourName}</label>
              <input
                type="text"
                maxLength={18}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>{t.pickColor}</label>
              <div className="color-picker-grid">
                {PLAYER_COLORS.slice(0, 7).map((c) => (
                  <button
                    type="button"
                    key={c}
                    className={`color-swatch ${colorInput === c ? 'selected' : ''}`}
                    style={{ background: c }}
                    onClick={() => setColorInput(c)}
                    aria-label={c}
                  >
                    {colorInput === c && <Check size={14} strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full btn-lg"
              disabled={roomInput.trim().length < 4 || !nameInput.trim()}
            >
              <Flame size={18} />
              <span>{t.joinRoom}</span>
            </button>

            <button type="button" className="btn btn-ghost btn-full" onClick={onBack}>
              {t.back}
            </button>
          </form>
        </main>
      </div>
    );
  }

  // ==================== CONNECTED SHELL ====================
  const myVoteCandidate = viewState?.candidates?.find((c) => c.id === viewState?.myVote);
  const myDelta = viewState?.reveal?.myDelta;
  const iAmInHotSeat = Boolean(myDelta?.isHotSeatWinner);

  return (
    <div className="phone-shell">
      <header className="phone-topbar">
        <div className="phone-brand">
          <span className="avatar-mini" style={{ background: joinedInfo.color }}>
            {getInitials(joinedInfo.name)}
          </span>
          <span className="phone-player-name">{joinedInfo.name}</span>
        </div>

        <div className="phone-top-right">
          <span className={`status-dot-pill ${status}`}>
            {status === 'connected' ? <Wifi size={13} /> : <WifiOff size={13} />}
            <span>{joinedInfo.roomCode}</span>
          </span>
          <button className="icon-btn small" onClick={handleLeave} title={t.leaveRoom}>
            <LogOut size={15} />
          </button>
        </div>
      </header>

      <main className="phone-body">
        {/* Room Not Found */}
        {status === 'not_found' && (
          <div className="phone-card centered">
            <WifiOff size={36} className="muted-icon" />
            <h2>{t.roomNotFound}</h2>
            <p className="muted">{t.roomNotFoundHint}</p>
            <div className="phone-btn-stack">
              <button
                className="btn btn-primary btn-full"
                onClick={() => netRef.current?.reconnect()}
              >
                <RotateCw size={16} />
                <span>{t.retry}</span>
              </button>
              <button className="btn btn-ghost btn-full" onClick={handleLeave}>
                {t.leaveRoom}
              </button>
            </div>
          </div>
        )}

        {/* Connecting / Waiting for first state */}
        {status !== 'not_found' && !viewState && (
          <div className="phone-card centered">
            <Flame size={40} className="empty-flame" />
            <h2>{status === 'reconnecting' ? t.reconnecting : t.connecting}</h2>
            <p className="muted">
              {t.roomCode}: <strong>{joinedInfo.roomCode}</strong>
            </p>
          </div>
        )}

        {/* LOBBY */}
        {viewState && viewState.phase === 'LOBBY' && (
          <div className="phone-card centered">
            <div className="phone-big-avatar" style={{ background: joinedInfo.color }}>
              {getInitials(joinedInfo.name)}
            </div>
            <h2>{t.youAreIn}</h2>
            <p className="muted">{t.waitingForHostStart}</p>
            <div className="phone-pill-stat">
              {t.playersJoined}: <strong>{viewState.playerCount}</strong>
            </div>
          </div>
        )}

        {/* VOTING */}
        {viewState && viewState.phase === 'VOTING' && viewState.prompt && (
          <div className="phone-voting">
            <div className="phone-round-bar">
              <span>{t.roundOf(viewState.round, viewState.totalRounds)}</span>
              {Boolean(viewState.voteEndsAt) && (
                <span className={`phone-timer ${secondsLeft <= 5 ? 'urgent' : ''}`}>
                  <Clock size={14} /> {secondsLeft}s
                </span>
              )}
            </div>

            <div className="phone-prompt-card">
              {lang === 'fr' ? viewState.prompt.fr : viewState.prompt.en}
            </div>

            {viewState.myVote && !changingVote ? (
              <div className="phone-card centered vote-locked-card">
                <div className="locked-check">
                  <Check size={32} strokeWidth={3} />
                </div>
                <h2>{t.voteLocked}</h2>
                {myVoteCandidate && (
                  <div className="voted-for-badge">
                    <span>{t.youVotedFor}</span>
                    <strong style={{ color: myVoteCandidate.color }}>
                      {myVoteCandidate.name}
                    </strong>
                  </div>
                )}
                <p className="muted">
                  {t.waitingForOthers} ({viewState.votedCount}/{viewState.totalVoters})
                </p>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setChangingVote(true)}
                >
                  {t.changeVote}
                </button>
              </div>
            ) : (
              <>
                <div className="vote-prompt-hint">{t.whoFitsBest}</div>
                <div className="vote-grid">
                  {viewState.candidates.map((c) => {
                    const isSelected = viewState.myVote === c.id;
                    return (
                      <button
                        key={c.id}
                        className={`vote-btn ${isSelected ? 'selected' : ''}`}
                        style={{ '--pcolor': c.color }}
                        onClick={() => handleVote(c.id)}
                      >
                        <span className="vote-btn-avatar" style={{ background: c.color }}>
                          {getInitials(c.name)}
                        </span>
                        <span className="vote-btn-name">{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* REVEAL */}
        {viewState && viewState.phase === 'REVEAL' && viewState.reveal && (
          <div className="phone-reveal">
            {iAmInHotSeat && (
              <div className="phone-hotseat-banner">
                <Flame size={28} />
                <h2>{t.youAreInHotSeat}</h2>
              </div>
            )}

            <div className="phone-card centered">
              <div className="muted small-label">{t.hotSeatWinnerLabel}</div>
              <div className="phone-winner-list">
                {viewState.reveal.winners.length === 0 ? (
                  <span>{t.noVotesCast}</span>
                ) : (
                  viewState.reveal.winners.map((w) => (
                    <span key={w.id} className="phone-winner-pill" style={{ borderColor: w.color }}>
                      <Crown size={15} style={{ color: '#f59e0b' }} />
                      <span>{w.name}</span>
                    </span>
                  ))
                )}
              </div>

              {myDelta && (
                <div className={`phone-result-box ${myDelta.matched ? 'hit' : 'miss'}`}>
                  {myDelta.matched ? (
                    <>
                      <div className="result-title">
                        <Sparkles size={18} /> {t.matchedMajority}
                      </div>
                      <div className="result-pts">
                        +{myDelta.points} {t.pts}
                        {myDelta.bonus > 0 && (
                          <span className="streak-tag">🔥 {t.streakBonus}</span>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="result-title">{t.missedMajority}</div>
                  )}
                </div>
              )}

              {viewState.me && (
                <div className="phone-stats-row">
                  <div className="stat-box">
                    <span className="stat-label">{t.yourScore}</span>
                    <span className="stat-val">{viewState.me.score}</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-label">{t.yourRank}</span>
                    <span className="stat-val">#{viewState.me.rank}</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-label">{t.streakLabel}</span>
                    <span className="stat-val">{viewState.me.streak}🔥</span>
                  </div>
                </div>
              )}

              <p className="muted small-note">{t.waitingForHostNext}</p>
            </div>
          </div>
        )}

        {/* GAME OVER */}
        {viewState && viewState.phase === 'GAME_OVER' && viewState.me && (
          <div className="phone-card centered">
            <Trophy size={42} className="trophy-gold" />
            <h2>{t.gameOver}</h2>
            <div className="phone-final-rank">#{viewState.me.rank}</div>
            <div className="phone-stats-row">
              <div className="stat-box">
                <span className="stat-label">{t.yourScore}</span>
                <span className="stat-val">{viewState.me.score}</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">{t.votesReceived}</span>
                <span className="stat-val">{viewState.me.votesReceived}🔥</span>
              </div>
            </div>
            <p className="muted small-note">{t.waitingForHostNext}</p>
          </div>
        )}
      </main>
    </div>
  );
}
