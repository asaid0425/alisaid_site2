// All 6 screens for SYNC. Each is a function component receiving `{ go, pulse }`.

// ---------- Shared chrome ----------
const StatusBar = ({ time = '8:42' }) => (
  <div className="statusbar">
    <div>{time}</div>
    <div className="indicators" style={{ color: 'var(--ink)' }}>
      <StatusBars />
      <StatusWifi />
      <StatusBattery />
    </div>
  </div>
);

const ScreenHeader = ({ title, sub, right, onBack }) => (
  <div style={{ padding: '8px 0 18px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
      {onBack && (
        <button className="ghost" onClick={onBack} style={{ marginLeft: -6, flexShrink: 0 }}>
          <IconBack size={22}/>
        </button>
      )}
      <div style={{ minWidth: 0 }}>
        {sub && <div className="label" style={{ marginBottom: 4 }}>{sub}</div>}
        <div className="h1">{title}</div>
      </div>
    </div>
    {right && <div style={{ flexShrink: 0 }}>{right}</div>}
  </div>
);

// ---------- HOME ----------
const HomeScreen = ({ go, pulse, aliMood, emmaMood, status }) => {
  return (
    <div className="screen-scroll float-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0 14px' }}>
        <div>
          <div className="small" style={{ letterSpacing: '0.12em', textTransform: 'uppercase' }}>Tuesday · May 12</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 26, marginTop: 2 }}>
            Good morning, <em style={{ fontStyle: 'italic' }}>Ali</em>
          </div>
        </div>
        <button className="ghost" onClick={() => go('notifications')} style={{ position: 'relative', color: 'var(--ink-2)' }}>
          <IconBell size={22} />
          <span style={{ position: 'absolute', top: 4, right: 4, width: 7, height: 7, borderRadius: 999, background: 'var(--sync)' }}/>
        </button>
      </div>

      {/* RINGS */}
      <div style={{ margin: '4px -8px 0' }}>
        <PulseRings pulse={pulse} aliMood={aliMood} emmaMood={emmaMood} size={340} />
      </div>

      {/* Status under rings */}
      <div style={{ textAlign: 'center', marginTop: -8 }}>
        <div className="pill sync" style={{ background: 'oklch(from var(--sync) l c h / 0.10)', borderColor: 'oklch(from var(--sync) l c h / 0.25)' }}>
          <span className="dot" />
          <span style={{ color: 'var(--ink)' }}>{status}</span>
        </div>
        <div className="body" style={{ marginTop: 10, fontSize: 13, maxWidth: 280, margin: '10px auto 0' }}>
          You're up <b style={{ color: 'var(--ink)' }}>+4</b> from last week. A quieter rhythm,
          but you're checking in more often.
        </div>
      </div>

      {/* THIS WEEK trend */}
      <div className="card" style={{ marginTop: 22, padding: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="label">This week</div>
            <div className="h2" style={{ marginTop: 4 }}>A <em>slow, warm</em> stretch</div>
          </div>
          <Spark data={[68, 70, 74, 72, 78, 82, 84]} color="var(--ali)" w={84} h={36} fill />
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: 14, flexWrap: 'wrap' }}>
          <Stat label="Check-ins" value="6" />
          <Stat label="Quality hours" value="4.2" />
          <Stat label="Voice notes" value="3" />
        </div>
      </div>

      {/* Insight cards */}
      <div style={{ marginTop: 18 }}>
        <div className="label" style={{ paddingLeft: 4, marginBottom: 10 }}>Gentle nudges</div>
        <div style={{ display: 'grid', gap: 10 }}>
          <NudgeCard
            tone="emma"
            icon={<IconWave size={18} />}
            title="Emma mentioned feeling stressed Tuesday"
            body="Her work-week tends to peak around now. A short voice note can land softly."
            cta="Suggest a check-in"
            onClick={() => go('coach')}
          />
          <NudgeCard
            tone="ali"
            icon={<IconCal size={18} />}
            title="No planned time together this week"
            body="Last shared activity was the Saturday walk. Want to put something on the calendar?"
            cta="Plan something"
          />
          <NudgeCard
            tone="sync"
            icon={<IconHeart size={18} />}
            title="She loves tulips — they're back in season"
            body="Saved from your March 4 note. Whole Foods on Spring St. carries them this week."
          />
        </div>
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div>
    <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1, color: 'var(--ink)' }}>{value}</div>
    <div className="small" style={{ marginTop: 4, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</div>
  </div>
);

const NudgeCard = ({ tone = 'ali', icon, title, body, cta, onClick }) => (
  <div className={`card tint-${tone}`} style={{ padding: 16 }}>
    <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 12, flexShrink: 0,
        display: 'grid', placeItems: 'center',
        background: 'oklch(1 0 0 / 0.6)',
        color: tone === 'emma' ? 'var(--emma)' : tone === 'sync' ? 'var(--sync)' : 'var(--ali)',
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, color: 'var(--ink)', fontWeight: 500, lineHeight: 1.35 }}>{title}</div>
        <div className="body" style={{ fontSize: 13, marginTop: 4 }}>{body}</div>
        {cta && (
          <button className="ghost" onClick={onClick} style={{ marginTop: 8, color: 'var(--ink)', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {cta} <IconChev size={14}/>
          </button>
        )}
      </div>
    </div>
  </div>
);

// ---------- MEMORY ----------
const MEMORY_GROUPS = [
  { id: 'love', label: 'Love language', icon: <IconHeart size={16}/>, count: 3,
    items: [
      { tag: 'Primary', text: 'Words of affirmation, then quality time.' },
      { tag: 'Note', text: 'Public compliments feel performative — write them privately.' },
    ]},
  { id: 'food', label: 'Favorite things', icon: <IconCup size={16}/>, count: 12,
    items: [
      { tag: 'Coffee', text: 'Oat flat white, half a sugar. Hates dark roast.' },
      { tag: 'Flowers', text: 'Tulips (any color), ranunculus. No lilies — allergy.' },
      { tag: 'Dinner out', text: 'Loves izakaya, anything with sea bream.' },
    ]},
  { id: 'dates', label: 'Anniversaries', icon: <IconCal size={16}/>, count: 4,
    items: [
      { tag: 'May 22', text: 'First trip together (Lisbon, 2023).' },
      { tag: 'Sep 4', text: 'Started dating.' },
      { tag: 'Mar 14', text: "Emma's mother's birthday — she'd love a call." },
    ]},
  { id: 'triggers', label: 'Emotional triggers', icon: <IconShield size={16}/>, count: 5,
    items: [
      { tag: 'Avoid', text: 'Big surprises during work weeks. She prefers warning.' },
      { tag: 'Comfort', text: 'Being asked "what would feel good right now" lands well.' },
    ]},
  { id: 'comm', label: 'Communication style', icon: <IconLanguage size={16}/>, count: 4,
    items: [
      { tag: 'During conflict', text: 'Needs a 20-min pause before talking through it.' },
      { tag: 'Texting', text: 'Voice notes over long texts. Replies slower at night.' },
    ]},
  { id: 'moments', label: 'Meaningful moments', icon: <IconLeaf size={16}/>, count: 18 },
];

const MemoryScreen = ({ go }) => {
  const [open, setOpen] = React.useState('food');
  return (
    <div className="screen-scroll float-in">
      <ScreenHeader title={<>About <em>Emma</em></>} sub="Memory" right={<button className="ghost" style={{ color: 'var(--ink-2)' }}><IconPlus size={20}/></button>} />

      {/* search */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px' }}>
        <IconSearch size={18} style={{ color: 'var(--ink-3)' }}/>
        <input placeholder="Search memories…" style={{
          flex: 1, border: 0, background: 'transparent', outline: 0,
          fontFamily: 'inherit', fontSize: 14, color: 'var(--ink)',
        }}/>
      </div>

      {/* hero card */}
      <div className="card tint-emma" style={{ marginTop: 14, padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
        <div className="avatar emma lg">E</div>
        <div style={{ flex: 1 }}>
          <div className="h2"><em>Emma Binosi</em></div>
          <div className="small" style={{ marginTop: 2 }}>Together since Sep 2022 · 1y 8m</div>
        </div>
        <button className="soft" onClick={() => go('partner')}>View</button>
      </div>

      {/* groups */}
      <div className="label" style={{ paddingLeft: 4, marginTop: 18, marginBottom: 10 }}>Categories</div>
      <div style={{ display: 'grid', gap: 8 }}>
        {MEMORY_GROUPS.map(g => (
          <div key={g.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <button onClick={() => setOpen(open === g.id ? null : g.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', border: 0, background: 'transparent',
              fontFamily: 'inherit', cursor: 'pointer', color: 'var(--ink)', textAlign: 'left',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center',
                background: 'oklch(from var(--emma) l c h / 0.12)', color: 'var(--emma)',
                flexShrink: 0,
              }}>{g.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{g.label}</div>
                <div className="small" style={{ marginTop: 2 }}>{g.count} entries</div>
              </div>
              <div style={{ color: 'var(--ink-3)', transform: open === g.id ? 'rotate(90deg)' : 'none', transition: 'transform 220ms' }}>
                <IconChev size={16}/>
              </div>
            </button>
            {open === g.id && g.items && (
              <div style={{ padding: '0 16px 16px', display: 'grid', gap: 8 }}>
                <div className="hairline" />
                {g.items.map((it, i) => (
                  <div key={i} style={{ paddingTop: 10 }}>
                    <div className="label" style={{ color: 'var(--emma)', marginBottom: 4 }}>{it.tag}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.5 }}>{it.text}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

// ---------- COACH ----------
const CoachScreen = ({ go }) => {
  return (
    <div className="screen-scroll float-in">
      <ScreenHeader title={<><em>Coach</em></>} sub="A quiet, private space" right={<div className="pill"><span className="dot" style={{ background: 'var(--sync)' }}/>Listening</div>} />

      {/* Today's reflection */}
      <div className="card tint-sync" style={{ padding: 20 }}>
        <div className="row" style={{ gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 999,
            background: 'oklch(from var(--sync) l c h / 0.18)', color: 'var(--sync)',
            display: 'grid', placeItems: 'center'
          }}><IconSparkle size={16}/></div>
          <div className="label" style={{ color: 'var(--sync)' }}>Today's reflection</div>
        </div>
        <div className="h2" style={{ marginTop: 10, fontSize: 20 }}>
          Emma tends to <em>value reassurance</em> during stressful work weeks.
        </div>
        <div className="body" style={{ marginTop: 8 }}>
          The last three Tuesdays followed a pattern — a long workday, fewer words, a quieter
          evening together. A small, specific message often lands more warmly than a question.
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          <button className="soft">Try a message</button>
          <button className="ghost" style={{ color: 'var(--ink-2)' }}>Save · Skip</button>
        </div>
      </div>

      {/* Suggestion stream */}
      <div className="label" style={{ paddingLeft: 4, marginTop: 22, marginBottom: 10 }}>Suggestions</div>

      <CoachBubble side="coach" tone="emma">
        <div className="body" style={{ color: 'var(--ink)' }}>
          You haven't planned a slow night together in 8 days. Would you like me to draft a short
          invite for tomorrow evening?
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          <button className="soft">Yes, draft it</button>
          <button className="ghost" style={{ color: 'var(--ink-3)' }}>Not now</button>
        </div>
      </CoachBubble>

      <CoachBubble side="user">
        <div style={{ fontSize: 14 }}>I think we had a small thing on Sunday — I want to bring it up but I'm worried about timing.</div>
      </CoachBubble>

      <CoachBubble side="coach" tone="ali">
        <div className="body" style={{ color: 'var(--ink)' }}>
          Bringing it up <em style={{ fontStyle: 'italic', fontFamily: 'var(--serif)' }}>soon</em>{' '}
          tends to be kinder than letting it settle. Try after dinner, when you're both unwound —
          and lead with what you noticed in <em style={{ fontStyle: 'italic', fontFamily: 'var(--serif)' }}>yourself</em>, not in her.
        </div>
        <div className="hairline" style={{ margin: '12px 0' }}/>
        <div className="label" style={{ color: 'var(--ink-3)', marginBottom: 6 }}>One way to start</div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16, lineHeight: 1.45, color: 'var(--ink)' }}>
          "I've been turning Sunday over a bit — can I share what I noticed?"
        </div>
      </CoachBubble>

      {/* skills */}
      <div className="label" style={{ paddingLeft: 4, marginTop: 22, marginBottom: 10 }}>This week's practice</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <SkillCard icon={<IconWave size={16}/>} title="De-escalation" body="Slowing the second sentence." active />
        <SkillCard icon={<IconHeart size={16}/>} title="Bids for connection" body="Naming the small ones." />
      </div>

      {/* input */}
      <div className="card" style={{ marginTop: 18, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <IconSparkle size={16} style={{ color: 'var(--sync)' }}/>
        <input placeholder="Ask Coach anything…" style={{ flex: 1, border: 0, background: 'transparent', outline: 0, fontSize: 14, fontFamily: 'inherit', color: 'var(--ink)' }}/>
        <button className="primary" style={{ padding: '6px 12px' }}>Send</button>
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

const CoachBubble = ({ side = 'coach', tone = 'sync', children }) => {
  const isUser = side === 'user';
  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
      <div className={isUser ? 'card' : `card tint-${tone}`} style={{
        maxWidth: '82%', padding: 14,
        borderRadius: isUser ? '22px 22px 6px 22px' : '22px 22px 22px 6px',
      }}>
        {children}
      </div>
    </div>
  );
};

const SkillCard = ({ icon, title, body, active }) => (
  <div className="card" style={{ padding: 14, ...(active ? { background: 'oklch(from var(--ali) l c h / 0.14)' } : {}) }}>
    <div style={{
      width: 28, height: 28, borderRadius: 10, display: 'grid', placeItems: 'center',
      background: 'oklch(1 0 0 / 0.6)', color: 'var(--ali)',
    }}>{icon}</div>
    <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500, marginTop: 10 }}>{title}</div>
    <div className="small" style={{ marginTop: 4, lineHeight: 1.45 }}>{body}</div>
  </div>
);

// ---------- TIMELINE ----------
const TIMELINE_DATA = [
  { month: 'May 2026', items: [
    { date: 'May 9', type: 'high',  title: 'Slow Saturday at the park', mood: 92, body: 'You walked the loop and talked about summer plans.' },
    { date: 'May 4', type: 'note',  title: 'Conflict — resolved Tuesday', mood: 62, body: 'A short tense evening, repaired the next morning.' },
  ]},
  { month: 'April 2026', items: [
    { date: 'Apr 22', type: 'high', title: 'Emma got the promotion', mood: 96, body: 'A small dinner at home. You stayed up talking.' },
    { date: 'Apr 14', type: 'note', title: 'Quiet stretch', mood: 70, body: 'Two long work-weeks. Less voice contact than usual.' },
  ]},
  { month: 'March 2026', items: [
    { date: 'Mar 14', type: 'low',  title: 'Hard week', mood: 48, body: 'Emma\'s family news. You held space without trying to fix.' },
    { date: 'Mar 2',  type: 'high', title: 'Trip to Mendocino', mood: 94, body: 'Three nights, no phones after dinner.' },
  ]},
];

const TimelineScreen = ({ go }) => {
  // generate a smooth emotional curve across all items (for header viz)
  const moods = TIMELINE_DATA.flatMap(s => s.items.map(i => i.mood)).reverse();
  return (
    <div className="screen-scroll float-in">
      <ScreenHeader title={<><em>Together</em>, lately</>} sub="Timeline" right={<button className="ghost" style={{ color: 'var(--ink-2)' }}><IconCal size={20}/></button>} />

      {/* emotional curve banner */}
      <div className="card" style={{ padding: 16 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="label">Emotional curve · 90 days</div>
            <div style={{ marginTop: 6, fontFamily: 'var(--serif)', fontSize: 20, lineHeight: 1.1 }}>A rising line<br/><em>through May</em></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <span className="pill"><span className="dot"/>Avg 78</span>
            <span className="pill" style={{ color: 'var(--sync)' }}>↑ 12 vs Q1</span>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <Spark data={moods} color="var(--ali)" w={320} h={56} fill />
        </div>
        <div className="row" style={{ marginTop: 6, justifyContent: 'space-between' }}>
          <span className="small">Mar</span><span className="small">Apr</span><span className="small">May</span>
        </div>
      </div>

      {/* legend */}
      <div className="row" style={{ marginTop: 16, padding: '0 4px', gap: 14, flexWrap: 'wrap' }}>
        <LegendDot color="var(--ali)" label="High" />
        <LegendDot color="oklch(0.78 0.05 50)" label="Steady" />
        <LegendDot color="var(--emma)" label="Tender" />
      </div>

      {/* timeline */}
      <div style={{ marginTop: 18, position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 18, top: 8, bottom: 8, width: 1,
          background: 'linear-gradient(to bottom, transparent, var(--hairline) 8%, var(--hairline) 92%, transparent)',
        }}/>
        {TIMELINE_DATA.map((section, si) => (
          <div key={section.month} style={{ marginBottom: 18 }}>
            <div className="label" style={{ paddingLeft: 44, marginBottom: 10 }}>{section.month}</div>
            <div style={{ display: 'grid', gap: 10 }}>
              {section.items.map((item, i) => (
                <TimelineItem key={i} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

const TimelineItem = ({ date, type, title, mood, body }) => {
  const dot = type === 'high' ? 'var(--ali)' : type === 'low' ? 'var(--emma)' : 'oklch(0.78 0.05 50)';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: 8, alignItems: 'flex-start' }}>
      <div style={{ position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', paddingTop: 18 }}>
        <div style={{
          width: 12, height: 12, borderRadius: 999, background: dot,
          boxShadow: `0 0 0 4px oklch(from ${dot} l c h / 0.18)`,
        }}/>
      </div>
      <div className="card" style={{ padding: 14 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="label">{date}</div>
          <div className="small">Mood · <span style={{ color: 'var(--ink)' }}>{mood}</span></div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)', marginTop: 4 }}>{title}</div>
        <div className="body" style={{ fontSize: 13, marginTop: 4 }}>{body}</div>
      </div>
    </div>
  );
};

const LegendDot = ({ color, label }) => (
  <div className="row" style={{ gap: 6 }}>
    <span style={{ width: 8, height: 8, borderRadius: 999, background: color }}/>
    <span className="small" style={{ color: 'var(--ink-2)' }}>{label}</span>
  </div>
);

// ---------- NOTIFICATIONS ----------
const NOTIFS = [
  { when: 'Now',          tone: 'sync', icon: <IconSparkle size={16}/>, title: 'Pulse improved after Saturday',
    body: 'Your check-in pattern shifted +6 points since last weekend.' },
  { when: '2h ago',        tone: 'emma', icon: <IconHeart size={16}/>, title: 'She mentioned loving tulips',
    body: 'Saved to Memory. Spring St. market has them this week.' },
  { when: '8h ago',        tone: 'ali',  icon: <IconCal size={16}/>,   title: 'No quality time logged in 8 days',
    body: 'A short evening at home tomorrow could shift the curve.' },
  { when: 'Yesterday',     tone: 'sync', icon: <IconWave size={16}/>,  title: 'Emma sent a soft check-in',
    body: '"Thinking of you" · 9:14pm. You replied within the hour.' },
  { when: 'Earlier',       tone: 'emma', icon: <IconLeaf size={16}/>,  title: 'Strong communication week',
    body: 'Six meaningful exchanges, three voice notes. A new high.' },
];

const NotificationsScreen = ({ go }) => {
  return (
    <div className="screen-scroll float-in">
      <ScreenHeader title={<><em>Quiet</em> updates</>} sub="Notifications" onBack={() => go('home')} right={<button className="ghost" style={{ color: 'var(--ink-2)', fontSize: 12, letterSpacing: '0.06em' }}>Clear</button>} />

      {/* Today */}
      <div className="label" style={{ paddingLeft: 4, marginBottom: 10 }}>Today</div>
      <div style={{ display: 'grid', gap: 10 }}>
        {NOTIFS.slice(0, 3).map((n, i) => <NotifCard key={i} {...n} />)}
      </div>

      <div className="label" style={{ paddingLeft: 4, marginTop: 20, marginBottom: 10 }}>Earlier this week</div>
      <div style={{ display: 'grid', gap: 10 }}>
        {NOTIFS.slice(3).map((n, i) => <NotifCard key={i} {...n} muted />)}
      </div>

      {/* preferences peek */}
      <div className="card" style={{ marginTop: 22, padding: 16 }}>
        <div className="row" style={{ gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10, display: 'grid', placeItems: 'center',
            background: 'oklch(from var(--ali) l c h / 0.12)', color: 'var(--ali)',
          }}><IconMoon size={16}/></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500 }}>Quiet hours</div>
            <div className="small">9:30pm — 7:30am · paused now</div>
          </div>
          <button className="soft">Edit</button>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

const NotifCard = ({ when, tone, icon, title, body, muted }) => (
  <div className={`card ${muted ? '' : `tint-${tone}`}`} style={{ padding: 14, opacity: muted ? 0.78 : 1 }}>
    <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
      <div style={{
        width: 30, height: 30, borderRadius: 10, flexShrink: 0, display: 'grid', placeItems: 'center',
        background: 'oklch(1 0 0 / 0.6)',
        color: tone === 'emma' ? 'var(--emma)' : tone === 'sync' ? 'var(--sync)' : 'var(--ali)',
      }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500 }}>{title}</div>
          <div className="small" style={{ flexShrink: 0, marginLeft: 8 }}>{when}</div>
        </div>
        <div className="body" style={{ fontSize: 13, marginTop: 3 }}>{body}</div>
      </div>
    </div>
  </div>
);

// ---------- PARTNER VIEW ----------
const PartnerScreen = ({ go, aliMood, emmaMood, pulse }) => {
  return (
    <div className="screen-scroll float-in">
      <ScreenHeader title={<><em>You</em> &amp; <em>Emma</em></>} sub="Partner view" right={<button className="ghost" style={{ color: 'var(--ink-2)' }}><IconLink size={20}/></button>} />

      {/* dual perspective */}
      <div className="card" style={{ padding: 18 }}>
        <div className="label" style={{ marginBottom: 14 }}>Emotional sync</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 14 }}>
          <PartnerSide name="Ali" role="You" mood={aliMood} color="var(--ali)" feeling="Steady, a little tired" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 38, lineHeight: 1, color: 'var(--sync)', letterSpacing: '-0.02em' }}>{pulse}%</div>
            <div className="label" style={{ marginTop: 4, color: 'var(--sync)' }}>in sync</div>
          </div>
          <PartnerSide name="Emma" role="Partner" mood={emmaMood} color="var(--emma)" feeling="Stretched, but warmer" align="right" />
        </div>
        <div className="hairline" style={{ margin: '16px 0' }}/>
        <div className="body" style={{ fontSize: 13 }}>
          You're <b style={{ color: 'var(--ink)' }}>slightly out of phase</b> this week — Emma's energy
          has been low while yours has been steady. That's often when soft, specific care lands hardest.
        </div>
      </div>

      {/* alignment grid */}
      <div className="label" style={{ paddingLeft: 4, marginTop: 22, marginBottom: 10 }}>Alignment</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <AlignTile label="Communication" value={88} barColor="var(--ali)" sub="Both prefer voice notes this week" />
        <AlignTile label="Affection" value={74} barColor="var(--emma)" sub="Emma's love language leading" />
        <AlignTile label="Energy match" value={62} barColor="var(--sync)" sub="Different rhythms — that's ok" />
        <AlignTile label="Repair" value={91} barColor="var(--ali)" sub="Quick to come back together" />
      </div>

      {/* shared goals */}
      <div className="label" style={{ paddingLeft: 4, marginTop: 22, marginBottom: 10 }}>Shared goals</div>
      <div style={{ display: 'grid', gap: 8 }}>
        <GoalRow title="Two phone-free evenings a week" progress={0.66} note="2 of 3 last week" done={[1,1,0]} />
        <GoalRow title="Plan one slow Saturday a month" progress={0.5} note="Next: May 24" done={[1,0]} />
        <GoalRow title="A weekly check-in walk" progress={1} note="3 in a row" done={[1,1,1]} />
      </div>

      {/* appreciation */}
      <div className="card tint-emma" style={{ marginTop: 22, padding: 18 }}>
        <div className="row" style={{ gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 999,
            background: 'oklch(from var(--emma) l c h / 0.18)', color: 'var(--emma)',
            display: 'grid', placeItems: 'center'
          }}><IconHeart size={16}/></div>
          <div className="label" style={{ color: 'var(--emma)' }}>Appreciation · from Emma</div>
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 19, fontStyle: 'italic', lineHeight: 1.4, marginTop: 10, color: 'var(--ink)' }}>
          "Thank you for not trying to fix Sunday. Just being there was the thing."
        </div>
        <div className="small" style={{ marginTop: 8 }}>Shared privately · May 6</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button className="soft">Send one back</button>
          <button className="ghost" style={{ color: 'var(--ink-3)' }}>Save</button>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
};

const PartnerSide = ({ name, role, mood, color, feeling, align = 'left' }) => (
  <div style={{ textAlign: align === 'right' ? 'right' : 'left' }}>
    <div className="row" style={{ justifyContent: align === 'right' ? 'flex-end' : 'flex-start', gap: 8 }}>
      {align === 'right' && <div>
        <div className="label" style={{ color }}>{role}</div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{name}</div>
      </div>}
      <div className={`avatar ${name.toLowerCase() === 'ali' ? 'ali' : 'emma'} lg`} style={{ width: 44, height: 44, fontSize: 15 }}>{name[0]}</div>
      {align !== 'right' && <div>
        <div className="label" style={{ color }}>{role}</div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{name}</div>
      </div>}
    </div>
    <div className="row" style={{ marginTop: 8, justifyContent: align === 'right' ? 'flex-end' : 'flex-start', gap: 6 }}>
      <MiniRing value={mood} color={color} size={36}/>
      <div className="small" style={{ color: 'var(--ink-2)', maxWidth: 90, lineHeight: 1.3, fontSize: 11 }}>{feeling}</div>
    </div>
  </div>
);

const AlignTile = ({ label, value, barColor, sub }) => (
  <div className="card" style={{ padding: 14 }}>
    <div className="label">{label}</div>
    <div className="row" style={{ marginTop: 6, alignItems: 'baseline', gap: 6 }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--ink)' }}>{value}</div>
      <div className="small">%</div>
    </div>
    <div style={{ height: 4, borderRadius: 999, background: 'var(--hairline)', marginTop: 8, overflow: 'hidden' }}>
      <div style={{ width: `${value}%`, height: '100%', background: barColor, borderRadius: 999 }}/>
    </div>
    <div className="small" style={{ marginTop: 6, lineHeight: 1.4 }}>{sub}</div>
  </div>
);

const GoalRow = ({ title, progress, note, done = [] }) => (
  <div className="card" style={{ padding: 14 }}>
    <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500, flex: 1, paddingRight: 8 }}>{title}</div>
      <div className="row" style={{ gap: 4 }}>
        {done.map((d, i) => (
          <div key={i} style={{
            width: 14, height: 14, borderRadius: 999,
            border: '1px solid var(--hairline)',
            background: d ? 'oklch(from var(--ali) l c h)' : 'transparent',
            color: 'white', display: 'grid', placeItems: 'center',
          }}>{d ? <IconCheck size={10}/> : null}</div>
        ))}
      </div>
    </div>
    <div className="small" style={{ marginTop: 6 }}>{note}</div>
  </div>
);

Object.assign(window, {
  StatusBar, HomeScreen, MemoryScreen, CoachScreen, TimelineScreen, NotificationsScreen, PartnerScreen
});
