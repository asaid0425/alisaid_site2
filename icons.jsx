// Minimal line icons — 1.4px stroke, currentColor.
const Icon = ({ children, size = 20, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {children}
  </svg>
);

const IconHome = (p) => (
  <Icon {...p}>
    <circle cx="9.5" cy="12" r="5.5" />
    <circle cx="14.5" cy="12" r="5.5" />
  </Icon>
);
const IconMemory = (p) => (
  <Icon {...p}>
    <path d="M5 4h11l3 3v13l-7-3-7 3z" />
    <path d="M8 9h8M8 13h5" />
  </Icon>
);
const IconCoach = (p) => (
  <Icon {...p}>
    <path d="M4 5h16v11H9l-5 4z" />
    <circle cx="9" cy="10.5" r="0.6" fill="currentColor" />
    <circle cx="12" cy="10.5" r="0.6" fill="currentColor" />
    <circle cx="15" cy="10.5" r="0.6" fill="currentColor" />
  </Icon>
);
const IconTimeline = (p) => (
  <Icon {...p}>
    <path d="M4 18c2-3 4-3 6 0s4 3 6 0 4-3 4-3" />
    <circle cx="6" cy="6" r="1.2" />
    <circle cx="12" cy="9" r="1.2" />
    <circle cx="18" cy="6" r="1.2" />
  </Icon>
);
const IconPartner = (p) => (
  <Icon {...p}>
    <circle cx="9" cy="9" r="3" />
    <circle cx="15" cy="9" r="3" />
    <path d="M4 19c0-3 2.5-5 5-5s5 2 5 5" />
    <path d="M14 19c0-3 2.5-5 5-5" />
  </Icon>
);
const IconBell = (p) => (
  <Icon {...p}>
    <path d="M6 16V11a6 6 0 1112 0v5l1.5 2H4.5z" />
    <path d="M10 20a2 2 0 004 0" />
  </Icon>
);
const IconBack = (p) => (
  <Icon {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Icon>
);
const IconSearch = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="M16 16l4 4" />
  </Icon>
);
const IconSparkle = (p) => (
  <Icon {...p}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    <path d="M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  </Icon>
);
const IconPlus = (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>;
const IconChev = (p) => <Icon {...p}><path d="M9 6l6 6-6 6"/></Icon>;
const IconHeart = (p) => <Icon {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/></Icon>;
const IconLeaf = (p) => <Icon {...p}><path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l8-8"/></Icon>;
const IconCup = (p) => <Icon {...p}><path d="M5 8h12v6a5 5 0 01-10 0V8h-2"/><path d="M17 9h2a2 2 0 010 4h-2"/><path d="M9 4v2M12 3v2M15 4v2"/></Icon>;
const IconCal = (p) => <Icon {...p}><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v4M15 4v4"/></Icon>;
const IconLanguage = (p) => <Icon {...p}><path d="M4 6h10M9 4v2M4 11c2 4 5 5 7 5"/><path d="M14 20l4-10 4 10M15.5 17h5"/></Icon>;
const IconGift = (p) => <Icon {...p}><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11"/><path d="M12 9c-2 0-4-1-4-3s2-2.5 4-1c2-1.5 4-1 4 1s-2 3-4 3z"/></Icon>;
const IconShield = (p) => <Icon {...p}><path d="M12 4l7 3v6c0 4-3 6-7 7-4-1-7-3-7-7V7z"/></Icon>;
const IconCheck = (p) => <Icon {...p}><path d="M5 12l4 4 10-10"/></Icon>;
const IconMoon = (p) => <Icon {...p}><path d="M19 14A8 8 0 0110 5a7 7 0 109 9z"/></Icon>;
const IconSun = (p) => <Icon {...p}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.5 1.5M17 17l1.5 1.5M5.5 18.5L7 17M17 7l1.5-1.5"/></Icon>;
const IconWave = (p) => <Icon {...p}><path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/></Icon>;
const IconLink = (p) => <Icon {...p}><path d="M10 14a4 4 0 01-1-6l3-3a4 4 0 116 6l-1 1"/><path d="M14 10a4 4 0 011 6l-3 3a4 4 0 11-6-6l1-1"/></Icon>;

// Status bar bits
const StatusBars = () => (
  <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="5" y="5" width="3" height="6" rx="0.5"/><rect x="10" y="3" width="3" height="8" rx="0.5"/><rect x="15" y="0" width="3" height="11" rx="0.5"/></svg>
);
const StatusWifi = () => (
  <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 11l-1.5-1.7a2 2 0 013 0L8 11zM3 6.3l1.4 1.6a4.6 4.6 0 017.2 0L13 6.3a6.7 6.7 0 00-10 0zM0 3.2L1.4 4.8a8.7 8.7 0 0113.2 0L16 3.2a10.7 10.7 0 00-16 0z"/></svg>
);
const StatusBattery = () => (
  <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="currentColor" opacity="0.6"/><rect x="2" y="2" width="16.5" height="8" rx="1.4" fill="currentColor"/><rect x="23.5" y="4" width="1.6" height="4" rx="0.6" fill="currentColor" opacity="0.6"/></svg>
);

Object.assign(window, {
  Icon, IconHome, IconMemory, IconCoach, IconTimeline, IconPartner, IconBell, IconBack,
  IconSearch, IconSparkle, IconPlus, IconChev, IconHeart, IconLeaf, IconCup, IconCal,
  IconLanguage, IconGift, IconShield, IconCheck, IconMoon, IconSun, IconWave, IconLink,
  StatusBars, StatusWifi, StatusBattery
});
