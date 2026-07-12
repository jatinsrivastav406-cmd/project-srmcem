import { Sidebar } from '../../components/Sidebar';

export default function Slide03BackendArch() {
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
      <Sidebar active="architecture" />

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
          Backend
        </div>
        <h1
          style={{
            fontSize: '3.8vw',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 1.5vh 0',
            letterSpacing: '-0.02em',
          }}
        >
          Backend Architecture
        </h1>
        <p style={{ fontSize: '1.2vw', color: '#9AA5CE', margin: '0 0 4vh 0', lineHeight: 1.5 }}>
          FastAPI app with modular routers, SQLAlchemy ORM, and auto-generated Swagger UI.
        </p>

        {/* Three numbered items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3vh', maxWidth: '55vw' }}>
          {/* Item 1 */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5vw' }}>
            <div
              style={{
                width: '3.2vw',
                height: '3.2vw',
                borderRadius: '50%',
                backgroundColor: 'rgba(122, 162, 247, 0.1)',
                border: '1px solid rgba(122, 162, 247, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7AA2F7',
                fontSize: '1.3vw',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              1
            </div>
            <div>
              <div style={{ fontSize: '1.35vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.8vh' }}>
                Modular Routers
              </div>
              <div style={{ fontSize: '1.05vw', color: '#9AA5CE', lineHeight: 1.55 }}>
                Three APIRouter modules:{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#7AA2F7', fontSize: '0.95vw' }}>/students</span>,{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#7AA2F7', fontSize: '0.95vw' }}>/courses</span>,{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#7AA2F7', fontSize: '0.95vw' }}>/feedback</span>{' '}
                — each with full CRUD, filters, sorting, and pagination. CORS middleware enables cross-origin frontend access.
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5vw' }}>
            <div
              style={{
                width: '3.2vw',
                height: '3.2vw',
                borderRadius: '50%',
                backgroundColor: 'rgba(158, 206, 106, 0.1)',
                border: '1px solid rgba(158, 206, 106, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#9ECE6A',
                fontSize: '1.3vw',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              2
            </div>
            <div>
              <div style={{ fontSize: '1.35vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.8vh' }}>
                SQLAlchemy ORM + Indexes
              </div>
              <div style={{ fontSize: '1.05vw', color: '#9AA5CE', lineHeight: 1.55 }}>
                4 ORM models (Student, Course, FeedbackCategory, Feedback) with composite indexes on frequently filtered
                columns — enabling fast queries on{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#9ECE6A', fontSize: '0.95vw' }}>rating</span>,{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#9ECE6A', fontSize: '0.95vw' }}>sentiment</span>,
                and foreign keys.
              </div>
            </div>
          </div>

          {/* Item 3 */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5vw' }}>
            <div
              style={{
                width: '3.2vw',
                height: '3.2vw',
                borderRadius: '50%',
                backgroundColor: 'rgba(224, 175, 104, 0.1)',
                border: '1px solid rgba(224, 175, 104, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#E0AF68',
                fontSize: '1.3vw',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              3
            </div>
            <div>
              <div style={{ fontSize: '1.35vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.8vh' }}>
                Pydantic v2 Schemas + Auto Docs
              </div>
              <div style={{ fontSize: '1.05vw', color: '#9AA5CE', lineHeight: 1.55 }}>
                Every endpoint uses typed Pydantic schemas for input validation and response serialisation. FastAPI
                auto-generates interactive Swagger UI at{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#E0AF68', fontSize: '0.95vw' }}>
                  /api/docs
                </span>{' '}
                and OpenAPI JSON at{' '}
                <span style={{ fontFamily: "'DM Mono', monospace", color: '#E0AF68', fontSize: '0.95vw' }}>
                  /api/openapi.json
                </span>.
              </div>
            </div>
          </div>
        </div>

        {/* Swagger badge */}
        <div style={{ marginTop: '4vh', display: 'flex', gap: '2vw', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.8vw',
              backgroundColor: 'rgba(158, 206, 106, 0.08)',
              border: '1px solid rgba(158, 206, 106, 0.2)',
              borderRadius: '0.4vw',
              padding: '1vh 1.5vw',
            }}
          >
            <div style={{ width: '0.6vw', height: '0.6vw', backgroundColor: '#9ECE6A', borderRadius: '50%' }} />
            <span style={{ fontSize: '0.95vw', color: '#9ECE6A', fontFamily: "'DM Mono', monospace" }}>
              Swagger UI live at /api/docs
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.8vw',
              backgroundColor: 'rgba(122, 162, 247, 0.08)',
              border: '1px solid rgba(122, 162, 247, 0.2)',
              borderRadius: '0.4vw',
              padding: '1vh 1.5vw',
            }}
          >
            <div style={{ width: '0.6vw', height: '0.6vw', backgroundColor: '#7AA2F7', borderRadius: '50%' }} />
            <span style={{ fontSize: '0.95vw', color: '#7AA2F7', fontFamily: "'DM Mono', monospace" }}>
              20+ REST endpoints
            </span>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>03</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
