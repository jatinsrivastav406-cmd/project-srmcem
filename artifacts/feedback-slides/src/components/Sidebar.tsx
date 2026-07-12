type ActiveItem =
  | 'overview'
  | 'techstack'
  | 'architecture'
  | 'datamodels'
  | 'input'
  | 'output'
  | 'analytics'
  | 'reactapp'
  | 'howtorun';

interface SidebarProps {
  active: ActiveItem;
}

function NavItem({ label, isActive }: { label: string; isActive: boolean }) {
  return (
    <div
      style={{
        fontSize: '1vw',
        color: isActive ? '#7AA2F7' : '#C0CAF5',
        fontWeight: isActive ? 500 : 400,
        opacity: isActive ? 1 : 0.7,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5vw',
      }}
    >
      {isActive && (
        <span
          style={{
            width: '4px',
            height: '1.2vw',
            backgroundColor: '#7AA2F7',
            borderRadius: '2px',
            marginLeft: '-3vw',
          }}
        />
      )}
      {label}
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div
      style={{
        fontSize: '0.9vw',
        fontWeight: 600,
        color: '#565F89',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        marginBottom: '2vh',
      }}
    >
      {children}
    </div>
  );
}

export function Sidebar({ active }: SidebarProps) {
  return (
    <div
      style={{
        width: '22vw',
        height: '100vh',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '5vh 3vw',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1vw', marginBottom: '6vh' }}>
        <div
          style={{
            width: '1.5vw',
            height: '1.5vw',
            backgroundColor: '#7AA2F7',
            borderRadius: '0.3vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: '0.7vw', height: '0.7vw', backgroundColor: '#1A1B26', borderRadius: '0.15vw' }} />
        </div>
        <div style={{ fontSize: '1.2vw', fontWeight: 700, color: '#FFFFFF' }}>feedback.api</div>
      </div>

      {/* Overview section */}
      <SectionLabel>Overview</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh', marginBottom: '4vh' }}>
        <NavItem label="Overview" isActive={active === 'overview'} />
        <NavItem label="Tech Stack" isActive={active === 'techstack'} />
      </div>

      {/* Backend section */}
      <SectionLabel>Backend</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh', marginBottom: '4vh' }}>
        <NavItem label="Architecture" isActive={active === 'architecture'} />
        <NavItem label="Data Models" isActive={active === 'datamodels'} />
      </div>

      {/* API section */}
      <SectionLabel>API Endpoints</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh', marginBottom: '4vh' }}>
        <NavItem label="Input (POST)" isActive={active === 'input'} />
        <NavItem label="Output (GET)" isActive={active === 'output'} />
        <NavItem label="Analytics" isActive={active === 'analytics'} />
      </div>

      {/* Frontend section */}
      <SectionLabel>Frontend</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
        <NavItem label="React App" isActive={active === 'reactapp'} />
        <NavItem label="How to Run" isActive={active === 'howtorun'} />
      </div>

      <div style={{ marginTop: 'auto', fontSize: '0.8vw', color: '#565F89' }}>v1.0 • 2026</div>
    </div>
  );
}
