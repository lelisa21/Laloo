import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import WalkScene from "../game/WalkScene";
import ArrivalContent from "./ArrivalContent";
import { STATIONS } from "../data/stations";

export default function PortfolioWalkthrough({ navigate }) {
  const [near, setNear] = useState(null);
  const [panelStation, setPanelStation] = useState(null);
  const [panelFading, setPanelFading] = useState(false);
  const [visited, setVisited] = useState([]);
  const [moveTarget, setMoveTarget] = useState(null);
  const [resetToken, setResetToken] = useState(0);
  const [playerPosition, setPlayerPosition] = useState({ x: 0, z: 3.2 });
  const [artifacts, setArtifacts] = useState([]);
  const [discoveryToast, setDiscoveryToast] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [questExpanded, setQuestExpanded] = useState(false);
  const [completionOpen, setCompletionOpen] = useState(false);
  const toastTimer = useRef(null);
  const previousBadgeCount = useRef(0);
  const audioRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const fadeTimer = useRef(null);
  const panelStationRef = useRef(null);
  panelStationRef.current = panelStation;

  const handleNear = useCallback((station) => {
    setNear(station);
    if (fadeTimer.current) window.clearTimeout(fadeTimer.current);
    if (station) {
      setPanelStation(station);
      setPanelFading(false);
    } else if (panelStationRef.current) {
      setPanelFading(true);
      fadeTimer.current = window.setTimeout(() => {
        setPanelStation(null);
        setPanelFading(false);
      }, 850);
    }
  }, []);

  useEffect(() => () => {
    if (fadeTimer.current) window.clearTimeout(fadeTimer.current);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const activeStation = useMemo(
    () => STATIONS.find((station) => station.id === near?.id) || null,
    [near],
  );
  const questList = useMemo(() => {
    const stationCount = visited.length;
    const artifactCount = artifacts.length;
    return [
      { id: "first-contact", title: "First contact", detail: "Reach any portfolio destination.", progress: Math.min(stationCount, 1), total: 1, reward: "Pathfinder", done: stationCount >= 1 },
      { id: "cartographer", title: "World cartographer", detail: "Discover three different destinations.", progress: Math.min(stationCount, 3), total: 3, reward: "Explorer", done: stationCount >= 3 },
      { id: "archive-keeper", title: "Archive keeper", detail: "Collect three hidden artifacts.", progress: Math.min(artifactCount, 3), total: 3, reward: "Curator", done: artifactCount >= 3 },
      { id: "full-circuit", title: "The complete circuit", detail: "Discover every destination and collect every archive.", progress: stationCount >= STATIONS.length && artifactCount >= 5 ? 1 : 0, total: 1, reward: "World builder", done: stationCount >= STATIONS.length && artifactCount >= 5 },
    ];
  }, [visited, artifacts]);
  const earnedBadges = questList.filter((quest) => quest.done);
  const worldComplete = visited.length === STATIONS.length && artifacts.length >= 5;

  useEffect(() => {
    if (earnedBadges.length > previousBadgeCount.current) {
      const newlyEarned = earnedBadges[earnedBadges.length - 1];
      if (previousBadgeCount.current > 0 || earnedBadges.length === 1) {
        setDiscoveryToast(`BADGE UNLOCKED · ${newlyEarned.reward}`);
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setDiscoveryToast(""), 3000);
      }
    }
    previousBadgeCount.current = earnedBadges.length;
  }, [earnedBadges.length]);

  useEffect(() => {
    if (worldComplete) setCompletionOpen(true);
  }, [worldComplete]);
  const closePanel = useCallback(() => {
    if (fadeTimer.current) window.clearTimeout(fadeTimer.current);
    setPanelStation(null);
    setPanelFading(false);
  }, []);
  const enterStation = useCallback((station) => {
    if (station) navigate(station.target);
  }, [navigate]);
  const nudge = (x, z) => setMoveTarget({ x, z });
  const handleCollect = useCallback((artifact) => {
    setArtifacts((current) => current.some((item) => item.id === artifact.id) ? current : [...current, artifact]);
    setDiscoveryToast(`ARCHIVE FOUND · ${artifact.label}`);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setDiscoveryToast(""), 2600);
    if (soundEnabledRef.current) {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!audioRef.current) audioRef.current = new AudioContextClass();
        const audio = audioRef.current;
        if (audio.state === "suspended") audio.resume();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(660, audio.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(990, audio.currentTime + 0.16);
        gain.gain.setValueAtTime(0.0001, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.28);
        oscillator.connect(gain); gain.connect(audio.destination);
        oscillator.start(); oscillator.stop(audio.currentTime + 0.29);
      } catch { /* Audio is an optional enhancement; gameplay remains available. */ }
    }
  }, []);

  return (
    <section className="walkthrough-hero" id="top" aria-labelledby="walkthrough-title">
      <div className="wrap">
        <div className="walkthrough-intro">
          <div>
            <h1 id="walkthrough-title">Walk through <em>what I build.</em></h1>
            <p className="walkthrough-copy">
              This is more than a page. Explore a small world built around my real projects,
              engineering decisions, experience and the person behind the work. Reach a
              destination to uncover its story.
            </p>
          </div>
          <div className="walkthrough-intro-aside">
            <span className="walkthrough-live"><i /> WORLD ONLINE</span>
            <span>6 DESTINATIONS · ONE WALK</span>
          </div>
        </div>

        <div className="walkthrough-game walk-game-single">
          <div
            className="walk-scene-wrap"
            onPointerDown={(event) => {
              if (!event.target.closest(".arrival-panel-floating")) closePanel();
            }}
          >
            <WalkScene onNear={handleNear} onVisited={setVisited} onInteract={enterStation}
              onStats={setPlayerPosition} onCollect={handleCollect}
              moveTarget={moveTarget} resetToken={resetToken} />
            <div className="walk-scene-vignette" />
            <div className="walk-game-top">
              <span className="walk-world-coordinates">X {playerPosition.x.toFixed(1)} · Z {playerPosition.z.toFixed(1)}</span>
              <span><b>THE PORTFOLIO FLOOR</b><small>Move freely. The world responds when you arrive.</small></span>
              <span className="walk-progress"><strong>{String(visited.length).padStart(2, "0")}</strong><i />
                {String(STATIONS.length).padStart(2, "0")} DISCOVERED</span>
            </div>

            <div className="walk-minimap" aria-label="Mini-map showing your position and destinations">
              <div className="walk-minimap-head"><span>WORLD MAP</span><b>{String(artifacts.length).padStart(2, "0")}/05</b></div>
              <svg viewBox="-6 -10 12 15" role="img" aria-label="Player position and six destinations">
                <path d="M0 -9 L0 -5 L-3.7 -2.6 L-1.25 -5.1 L1.25 -5.1 L3.7 -2.6 L-2.55 -8.2 L2.55 -8.2" fill="none" stroke="rgba(119,220,196,.35)" strokeWidth=".08" strokeDasharray=".18 .18" />
                {STATIONS.map((station) => <circle key={station.id} cx={station.x} cy={station.z} r=".22" fill={visited.includes(station.id) ? "#8be3cb" : "#d3b98a"} stroke="#071112" strokeWidth=".08" />)}
                <circle className="walk-map-player" cx={playerPosition.x} cy={playerPosition.z} r=".25" />
              </svg>
              <small>YOU ARE HERE</small>
            </div>
            <div className="walk-game-tools">
              <button onClick={() => setSoundEnabled((value) => !value)} aria-pressed={soundEnabled} title="Toggle discovery sounds">{soundEnabled ? "♫ SOUND ON" : "♫ SOUND OFF"}</button>
              <span>✦ {artifacts.length} / 5 ARCHIVES</span>
            </div>
            {discoveryToast && <div className="walk-discovery-toast" role="status">✦ {discoveryToast}</div>}

            <aside className={`walk-quest-tracker${playerPosition.x > 0.15 ? " quest-right" : " quest-left"}${questExpanded ? " is-expanded" : ""}`} aria-label="Exploration quests">
              <button className="walk-quest-toggle" onClick={() => setQuestExpanded((value) => !value)} aria-expanded={questExpanded}>
                <span><i className="quest-spark">✦</i> ACTIVE QUESTS</span>
                <b>{earnedBadges.length}/{questList.length} BADGES <span>{questExpanded ? "−" : "+"}</span></b>
              </button>
              <div className="walk-quest-summary">
                <strong>{questList.filter((quest) => quest.done).length === questList.length ? "World mastered" : `${questList.filter((quest) => quest.done).length} quests complete`}</strong>
                <span>{visited.length} / {STATIONS.length} destinations · {artifacts.length} / 5 archives</span>
              </div>
              {questExpanded && <div className="walk-quest-list">
                {questList.map((quest) => <div className={`walk-quest-item${quest.done ? " is-done" : ""}`} key={quest.id}>
                  <div className="walk-quest-item-top"><b>{quest.title}</b><span>{quest.done ? "✓ COMPLETE" : `${quest.progress}/${quest.total}`}</span></div>
                  <p>{quest.detail}</p>
                  <div className="walk-quest-progress"><i style={{ width: `${(quest.progress / quest.total) * 100}%` }} /></div>
                  <small>REWARD · {quest.reward}</small>
                </div>)}
                <div className="walk-badge-row"><span>BADGES EARNED</span>{earnedBadges.length ? earnedBadges.map((quest) => <b key={quest.id} title={quest.reward}>✦ {quest.reward}</b>) : <small>Complete a quest to earn your first badge.</small>}</div>
              </div>}
            </aside>

            {!activeStation && !panelStation && (
              <div className="walk-idle-prompt" aria-live="polite">
                <span>YOUR NEXT DISCOVERY</span><b>Follow the illuminated route</b>
                <small>WASD / arrows to move · click the floor to walk</small>
              </div>
            )}

            {panelStation && (
              <aside
                className={`arrival-panel arrival-panel-floating${playerPosition.x > 0.15 ? " is-left" : " is-right"}${panelFading ? " is-fading" : ""}`}
                key={panelStation.id}
                aria-live="polite"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="arrival-heading">
                  <div>
                    <span className="arrival-status"><i /> DESTINATION REACHED / {panelStation.id.toUpperCase()}</span>
                    <h2>{panelStation.label}</h2>
                    <p>{panelStation.sub}</p>
                  </div>
                  <button className="arrival-close" onClick={closePanel} aria-label="Close destination details">×</button>
                </div>
                <div className="arrival-floating-body">
                  <ArrivalContent station={panelStation} navigate={navigate} />
                </div>
                {activeStation && <button className="arrival-open-destination" onClick={() => enterStation(activeStation)}>
                  OPEN FULL DESTINATION <span>↗</span>
                </button>}
              </aside>
            )}

            {completionOpen && (
              <div className="walk-completion-backdrop" role="presentation" onPointerDown={(event) => { if (event.target === event.currentTarget) setCompletionOpen(false); }}>
                <section className="walk-completion-card" role="dialog" aria-modal="true" aria-labelledby="walk-completion-title">
                  <button className="walk-completion-close" onClick={() => setCompletionOpen(false)} aria-label="Close completion screen">×</button>
                  <span className="walk-completion-kicker">✦ WORLD EXPLORATION COMPLETE ✦</span>
                  <div className="walk-completion-emblem">✧</div>
                  <h2 id="walk-completion-title">You found the whole story.</h2>
                  <p>You explored every destination and recovered every hidden archive. Thanks for taking the scenic route through my work.</p>
                  <div className="walk-completion-stats">
                    <div><b>{visited.length}/{STATIONS.length}</b><span>DESTINATIONS</span></div>
                    <div><b>{artifacts.length}/5</b><span>ARCHIVES</span></div>
                    <div><b>{earnedBadges.length}</b><span>BADGES</span></div>
                  </div>
                  <div className="walk-completion-badges">{earnedBadges.map((quest) => <span key={quest.id}>✦ {quest.reward}</span>)}</div>
                  <button className="walk-completion-action" onClick={() => setCompletionOpen(false)}>KEEP EXPLORING <span>↗</span></button>
                </section>
              </div>
            )}

            <div className="walk-game-hud-bottom">
              <div className="walk-hud-tip"><span className="hud-live-dot" />
                {activeStation ? <><b>{activeStation.label}</b><small>Press E to explore</small></> :
                  <><b>Explore at your own pace</b><small>WASD / arrows · click-to-walk · E to enter</small></>}
              </div>
              <div className="walk-mobile-controls" aria-label="Touch movement controls">
                <button onClick={() => nudge(0, -1.35)} aria-label="Move forward">↑</button>
                <div><button onClick={() => nudge(-1.35, 0)} aria-label="Move left">←</button>
                  <button onClick={() => nudge(0, 1.35)} aria-label="Move backward">↓</button>
                  <button onClick={() => nudge(1.35, 0)} aria-label="Move right">→</button></div>
              </div>
              <button className="walk-enter-button" disabled={!activeStation}
                onClick={() => enterStation(activeStation)}>
                <span>{activeStation ? "EXPLORE DESTINATION" : "FIND A DESTINATION"}</span><b>↗</b>
              </button>
            </div>
          </div>
        </div>

        <div className="walkthrough-foot">
          <span>{visited.length} OF {STATIONS.length} DISCOVERED · {visited.length === STATIONS.length ? "WORLD COMPLETE" : "THERE IS MORE TO FIND"}</span>
          <button onClick={() => { closePanel(); setVisited([]); setArtifacts([]); setDiscoveryToast(""); setNear(null); setMoveTarget(null); setQuestExpanded(false); setCompletionOpen(false); previousBadgeCount.current = 0; if (toastTimer.current) window.clearTimeout(toastTimer.current); setResetToken((v) => v + 1); }}>
            RESTART THE WALK ↺
          </button>
        </div>
      </div>
    </section>
  );
}
