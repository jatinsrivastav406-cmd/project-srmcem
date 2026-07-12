import { Sidebar } from '../../components/Sidebar';

function TechBadge({
  name,
  version,
  color,
  role,
}: {
  name: string;
  version: string;
  color: string;
  role: string;
}) {
  return (
    <div
      style={{
        backgroundColor: '#16161E',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '0.5vw',
        padding: '2vh 1.8vw',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8vh',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '1.15vw', fontWeight: 700, color: '#FFFFFF' }}>{name}</div>
        <div
          style={{
            fontSize: '0.8vw',
            fontFamily: "'DM Mono', monospace",
            color,
            backgroundColor: `${color}18`,
            border: `1px solid ${color}33`,
            borderRadius: '0.3vw',
            padding: '0.3vh 0.6vw',
          }}
        >
          {version}
        </div>
      </div>
      <div style={{ fontSize: '0.95vw', color: '#9AA5CE' }}>{role}</div>
    </div>
  );
}

export default function Slide02TechStack() {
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
      <Sidebar active="techstack" />

      <div
        style={{
          flex: 1,
          padding: '7vh 5vw',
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
          Overview
        </div>
        <h1
          style={{
            fontSize: '3.8vw',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 3.5vh 0',
            letterSpacing: '-0.02em',
          }}
        >
          Tech Stack
        </h1>

        {/* Two columns: Backend | Frontend */}
        <div style={{ display: 'flex', gap: '3vw', flex: 1 }}>
          {/* Backend */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <div
              style={{
                fontSize: '0.95vw',
                fontWeight: 600,
                color: '#565F89',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5vh',
              }}
            >
              Backend
            </div>
            <TechBadge name="Python 3.11" version="3.11+" color="#9ECE6A" role="Runtime" />
            <TechBadge name="FastAPI" version="0.115" color="#7AA2F7" role="REST API framework" />
            <TechBadge name="SQLAlchemy" version="2.x" color="#E0AF68" role="ORM — sync engine" />
            <TechBadge name="Pydantic" version="v2" color="#7AA2F7" role="Request / response validation" />
            <TechBadge name="PostgreSQL" version="psycopg2" color="#9ECE6A" role="Relational database" />
            <TechBadge name="Uvicorn" version="ASGI" color="#565F89" role="ASGI server" />
          </div>

          {/* Frontend */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <div
              style={{
                fontSize: '0.95vw',
                fontWeight: 600,
                color: '#565F89',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5vh',
              }}
            >
              Frontend
            </div>
            <TechBadge name="React 18" version="18.x" color="#7AA2F7" role="UI framework" />
            <TechBadge name="Vite" version="5.x" color="#E0AF68" role="Build tool + dev server" />
            <TechBadge name="TypeScript" version="5.x" color="#7AA2F7" role="Type-safe JS" />
            <TechBadge name="shadcn/ui + Tailwind" version="v4" color="#9ECE6A" role="UI components + styling" />
            <TechBadge name="TanStack Query" version="v5" color="#FF9E64" role="Server-state data fetching" />
            <TechBadge name="Orval v8" version="8.x" color="#E0AF68" role="OpenAPI → typed hooks codegen" />
          </div>
        </div>

        <div style={{ marginTop: '3vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>02</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
