// SYNC — app shell. Navigation between screens, status overlay above each phone,
// Tweaks panel for palette + pulse + names.

const SCREENS = [
  { id: 'home',        label: 'Home',     Icon: IconHome,     status: 'Feeling connected' },
  { id: 'memory',      label: 'Memory',   Icon: IconMemory,   status: 'About Emma' },
  { id: 'coach',       label: 'Coach',    Icon: IconCoach,    status: 'Listening' },
  { id: 'timeline',    label: 'Timeline', Icon: IconTimeline, status: 'Together, lately' },
  { id: 'partner',     label: 'Together', Icon: IconPartner,  status: 'You & Emma' },
];

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "warm",
  "pulse": 84,
  "aliMood": 88,
  "emmaMood": 80,
  "pulseStatus": "Feeling connected",
  "showSingle": false,
  "activeScreen": "home"
}/*EDITMODE-END*/;

const STATUS_OPTIONS = [
  'Feeling connected',
  'Strong communication week',
  'Needs reassurance',
  'Emotionally distant',
  'Repairing softly',
];

function Phone({ screenId, go, t }) {
  const screen = SCREENS.find(s => s.id === screenId) || SCREENS[0];
  const time = '8:42';
  const renderScreen = () => {
    const props = {
      go,
      pulse: t.pulse,
      aliMood: t.aliMood,
      emmaMood: t.emmaMood,
      status: t.pulseStatus,
    };
    switch (screenId) {
      case 'home':          return <HomeScreen {...props} />;
      case 'memory':        return <MemoryScreen {...props} />;
      case 'coach':         return <CoachScreen {...props} />;
      case 'timeline':      return <TimelineScreen {...props} />;
      case 'notifications': return <NotificationsScreen {...props} />;
      case 'partner':       return <PartnerScreen {...props} />;
      default:              return <HomeScreen {...props} />;
    }
  };

  const isTabbed = screenId !== 'notifications';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div data-screen-label={screen.label}>
        <div className="phone">
          <StatusBar time={time} />
          <div className="screen-body">
            {renderScreen()}
            {isTabbed && (
              <nav className="tabbar">
                {SCREENS.map(s => (
                  <button key={s.id} className={`tab ${s.id === screenId ? 'active' : ''}`} onClick={() => go(s.id)}>
                    <div className="tab-icon"><s.Icon size={18} /></div>
                    <span>{s.label}</span>
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
        {screen.label}
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(DEFAULTS);
  const [active, setActive] = React.useState(t.activeScreen || 'home');

  // apply theme to body
  React.useEffect(() => {
    document.body.setAttribute('data-theme', t.theme || 'warm');
  }, [t.theme]);

  const go = (id) => {
    setActive(id);
    setTweak('activeScreen', id);
  };

  // Build the screen set to display
  const screenList = t.showSingle
    ? [active]
    : ['home', 'memory', 'coach', 'timeline', 'notifications', 'partner'];

  return (
    <div className="stage">
      <header className="stage-header">
        <div className="mark">SYNC <b>relationship wellness</b></div>
        <div className="sub">Ali &amp; Emma · concept prototype</div>
      </header>

      <div className="phone-row">
        {screenList.map(id => (
          <Phone key={id} screenId={id} go={go} t={t} />
        ))}
      </div>

      <footer style={{ color: 'var(--ink-3)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', textAlign: 'center', maxWidth: 520 }}>
        Tap any tab inside a phone to navigate · open <b>Tweaks</b> to adjust the pulse, theme &amp; layout
      </footer>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Layout" />
        <TweakToggle label="Single-screen focus" value={t.showSingle} onChange={v => setTweak('showSingle', v)} />
        {t.showSingle && (
          <TweakSelect
            label="Active screen"
            value={active}
            onChange={v => go(v)}
            options={[
              { value: 'home',          label: 'Home dashboard' },
              { value: 'memory',        label: 'Memory' },
              { value: 'coach',         label: 'Coach' },
              { value: 'timeline',      label: 'Timeline' },
              { value: 'notifications', label: 'Notifications' },
              { value: 'partner',       label: 'Partner view' },
            ]}
          />
        )}

        <TweakSection label="Palette" />
        <TweakRadio
          label="Theme"
          value={t.theme}
          onChange={v => setTweak('theme', v)}
          options={[
            { value: 'warm',     label: 'Peach' },
            { value: 'lavender', label: 'Lavender' },
            { value: 'sage',     label: 'Sage' },
            { value: 'rose',     label: 'Rose' },
          ]}
        />

        <TweakSection label="Relationship pulse" />
        <TweakSlider label="Pulse score" min={20} max={100} step={1} value={t.pulse} onChange={v => setTweak('pulse', v)} />
        <TweakSlider label="Ali — mood" min={20} max={100} step={1} value={t.aliMood} onChange={v => setTweak('aliMood', v)} />
        <TweakSlider label="Emma — mood" min={20} max={100} step={1} value={t.emmaMood} onChange={v => setTweak('emmaMood', v)} />
        <TweakSelect
          label="Status copy"
          value={t.pulseStatus}
          onChange={v => setTweak('pulseStatus', v)}
          options={STATUS_OPTIONS.map(s => ({ value: s, label: s }))}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
