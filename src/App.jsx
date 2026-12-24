import React, { useState } from 'react';
import { Tv, Smartphone, Flame } from 'lucide-react';
import HostView from './components/HostView';
import PlayerView from './components/PlayerView';
import { getInitialLang, saveLang, LOBBY_URL } from './net/lobbyHandoff';
import { getStrings } from './i18n/strings';

function getUrlParams() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    host: params.get('host') === '1',
    room: (params.get('room') || '').toUpperCase().trim(),
    pid: params.get('pid') || '',
    name: params.get('name') || '',
    color: params.get('color') || '',
    fromLobby: params.get('from') === 'lobby',
  };
}

export default function App() {
  const initial = getUrlParams();
  const [lang, setLang] = useState(getInitialLang);
  const [role, setRole] = useState(() => {
    if (initial.host) return 'host';
    if (initial.room) return 'player';
    return 'landing';
  });

  const t = getStrings(lang);

  const handleLangChange = (next) => {
    setLang(next);
    saveLang(next);
  };

  if (role === 'host') {
    return (
      <HostView
        initialRoomCode={initial.room}
        fromLobby={initial.fromLobby}
        lang={lang}
        onLangChange={handleLangChange}
        onBack={() => {
          if (window.self !== window.top) {
            window.parent.postMessage({ type: 'HARIZ_RETURN_LOBBY' }, '*');
            return;
          }
          if (initial.fromLobby && initial.room) {
            window.location.href = `${LOBBY_URL}/?host=1&room=${encodeURIComponent(initial.room)}&lang=${lang}`;
            return;
          }
          if (window.location.search) {
            window.history.replaceState({}, '', window.location.pathname);
          }
          setRole('landing');
        }}
      />
    );
  }

  if (role === 'player') {
    return (
      <PlayerView
        initialRoomCode={initial.room}
        initialPid={initial.pid}
        initialName={initial.name}
        initialColor={initial.color}
        fromLobby={initial.fromLobby}
        lang={lang}
        onLangChange={handleLangChange}
        onBack={() => {
          if (window.location.search) {
            window.history.replaceState({}, '', window.location.pathname);
          }
          setRole('landing');
        }}
      />
    );
  }

  return (
    <div className="landing">
      <div className="lang-floating">
        <button
          className={`lang-pill ${lang === 'en' ? 'active' : ''}`}
          onClick={() => handleLangChange('en')}
        >
          EN
        </button>
        <button
          className={`lang-pill ${lang === 'fr' ? 'active' : ''}`}
          onClick={() => handleLangChange('fr')}
        >
          FR
        </button>
      </div>

      <div className="brand-badge">
        <Flame size={16} /> {t.brandSubtitle}
      </div>

      <h1 className="landing-title">HOTSEAT</h1>
      <p className="landing-sub">{t.landingDesc}</p>

      <div className="landing-cards">
        <button className="mode-card" onClick={() => setRole('host')}>
          <div className="mode-icon">
            <Tv size={28} />
          </div>
          <h2>{t.hostOnProjector}</h2>
          <p>{t.hostOnProjectorDesc}</p>
        </button>

        <button className="mode-card secondary" onClick={() => setRole('player')}>
          <div className="mode-icon">
            <Smartphone size={28} />
          </div>
          <h2>{t.joinOnPhone}</h2>
          <p>{t.joinOnPhoneDesc}</p>
        </button>
      </div>

      <div className="landing-footer">
        <a href={LOBBY_URL} className="hub-link">
          {t.backToHub}
        </a>
      </div>
    </div>
  );
}
