import { Sidebar } from '../../components/Sidebar';

function PageRow({ name, desc }: { name: string; desc: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5vw',
        padding: '1.2vh 1.5vw',
        backgroundColor: '#16161E',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '0.4vw',
      }}
    >
      <div style={{ width: '0.5vw', height: '0.5vw', backgroundColor: '#7AA2F7', borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ fontSize: '1vw', fontWeight: 600, color: '#FFFFFF', flexShrink: 0, minWidth: '10vw' }}>{name}</div>
      <div style={{ fontSize: '0.95vw', color: '#9AA5CE' }}>{desc}</div>
    </div>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <div
      style={{
        fontSize: '0.85vw',
        fontFamily: "'DM Mono', monospace",
        color,
        backgroundColor: `${color}15`,
        border: `1px solid ${color}30`,
        borderRadius: '0.3vw',
        padding: '0.5vh 0.8vw',
      }}
    >
      {label}
    </div>
  );
}

export default function Slide08Frontend() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#1A1B26',
        fontFamily: "'Inter', sans-serif",
        display: 'flex',
        color: '#C0CAF5',
        position: 'relative',
      }}
    >
      <Sidebar active="reactapp" />

      <div
        style={{
          flex: 1,
          padding: '7vh 5.5vw',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            fontSize: '1vw',
            color: '#7AA2F7',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: 600,
            marginBottom: '1vh',
          }}
        >
          Frontend
        </div>
        <h1
          style={{
            fontSize: '3.5vw',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 1.5vh 0',
            letterSpacing: '-0.02em',
          }}
        >
          Frontend — React App
        </h1>

        {/* Tech badges row */}
        <div style={{ display: 'flex', gap: '0.8vw', flexWrap: 'wrap', marginBottom: '3vh' }}>
          <Badge label="React 18" color="#7AA2F7" />
          <Badge label="Vite" color="#E0AF68" />
          <Badge label="TypeScript" color="#7AA2F7" />
          <Badge label="shadcn/ui" color="#9ECE6A" />
          <Badge label="Tailwind CSS" color="#9ECE6A" />
          <Badge label="Recharts" color="#FF9E64" />
          <Badge label="TanStack Query" color="#FF9E64" />
          <Badge label="Orval codegen" color="#E0AF68" />
          <Badge label="Wouter" color="#565F89" />
        </div>

        {/* 7 pages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5vh', flex: 1 }}>
          <div
            style={{
              fontSize: '0.9vw',
              fontWeight: 600,
              color: '#565F89',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.5vh',
            }}
          >
            7 Pages — all wired to live API
          </div>
          <PageRow name="Dashboard" desc="Global stats, top courses by avg rating, sentiment breakdown (Recharts pie chart)" />
          <PageRow name="Courses List" desc="Paginated course grid with search and semester filter" />
          <PageRow name="Course Detail" desc="Per-course analytics — rating distribution bar chart, feedback list" />
          <PageRow name="Students List" desc="Paginated student table with search by name or email" />
          <PageRow name="Student Detail" desc="Student profile + full feedback history with filters" />
          <PageRow name="Feedback Inbox" desc="All feedback with filter by course, sentiment, rating, category" />
          <PageRow name="Submit Feedback" desc="Validated form — Zod schema + Pydantic double-validation" />
        </div>

        {/* Codegen note */}
        <div
          style={{
            marginTop: '2vh',
            padding: '1.5vh 2vw',
            backgroundColor: 'rgba(122, 162, 247, 0.06)',
            border: '1px solid rgba(122, 162, 247, 0.15)',
            borderRadius: '0.4vw',
            fontSize: '0.95vw',
            color: '#9AA5CE',
            fontFamily: "'DM Mono', monospace",
          }}
        >
          OpenAPI spec{' '}
          <span style={{ color: '#565F89' }}>→</span>{' '}
          Orval v8 codegen{' '}
          <span style={{ color: '#565F89' }}>→</span>{' '}
          typed React Query hooks{' '}
          <span style={{ color: '#565F89' }}>→</span>{' '}
          <span style={{ color: '#7AA2F7' }}>zero hand-written API calls</span>
        </div>

        <div style={{ marginTop: '2vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>08</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
