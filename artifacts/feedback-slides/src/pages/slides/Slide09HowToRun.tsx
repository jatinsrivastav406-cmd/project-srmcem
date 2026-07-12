import { Sidebar } from '../../components/Sidebar';

function Step({
  num,
  title,
  code,
  color,
}: {
  num: string;
  title: string;
  code: string;
  color: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2vw' }}>
      <div
        style={{
          width: '2.8vw',
          height: '2.8vw',
          borderRadius: '50%',
          backgroundColor: `${color}12`,
          border: `1px solid ${color}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
          fontSize: '1.1vw',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {num}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '1.1vw', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.6vh' }}>{title}</div>
        <div
          style={{
            backgroundColor: '#16161E',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '0.4vw',
            padding: '1vh 1.5vw',
            fontFamily: "'DM Mono', monospace",
            fontSize: '0.9vw',
            color: '#9ECE6A',
          }}
        >
          {code}
        </div>
      </div>
    </div>
  );
}

export default function Slide09HowToRun() {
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
      <Sidebar active="howtorun" />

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
          How to Run (VS Code)
        </h1>
        <p style={{ fontSize: '1.15vw', color: '#9AA5CE', margin: '0 0 3.5vh 0', lineHeight: 1.5 }}>
          Requires Python 3.11+, Node 20+, and pnpm 9+.
        </p>

        <div style={{ display: 'flex', gap: '4vw' }}>
          {/* Left column: Backend steps */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5vh' }}>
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
              Backend
            </div>
            <Step
              num="1"
              color="#7AA2F7"
              title="Clone &amp; enter repo"
              code="git clone &lt;repo-url&gt; &amp;&amp; cd project"
            />
            <Step
              num="2"
              color="#9ECE6A"
              title="Install Python deps"
              code="cd artifacts/api-server &amp;&amp; pip install -r requirements.txt"
            />
            <Step
              num="3"
              color="#E0AF68"
              title="Start API server"
              code="uvicorn main:app --host 0.0.0.0 --port 8000 --reload"
            />
            <Step
              num="4"
              color="#FF9E64"
              title="Seed demo data"
              code="python seed.py"
            />
          </div>

          {/* Right column: Frontend steps + info */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5vh' }}>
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
              Frontend
            </div>
            <Step
              num="5"
              color="#7AA2F7"
              title="Install JS deps"
              code="pnpm install"
            />
            <Step
              num="6"
              color="#9ECE6A"
              title="Start dev server"
              code="pnpm --filter @workspace/feedback-app run dev"
            />

            {/* URL cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2vh', marginTop: '1vh' }}>
              <div
                style={{
                  backgroundColor: 'rgba(122, 162, 247, 0.06)',
                  border: '1px solid rgba(122, 162, 247, 0.15)',
                  borderRadius: '0.4vw',
                  padding: '1.2vh 1.5vw',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1vw',
                }}
              >
                <div style={{ width: '0.5vw', height: '0.5vw', backgroundColor: '#7AA2F7', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.9vw', color: '#9AA5CE' }}>Frontend:</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.9vw', color: '#7AA2F7' }}>
                  http://localhost:5173
                </span>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(158, 206, 106, 0.06)',
                  border: '1px solid rgba(158, 206, 106, 0.15)',
                  borderRadius: '0.4vw',
                  padding: '1.2vh 1.5vw',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1vw',
                }}
              >
                <div style={{ width: '0.5vw', height: '0.5vw', backgroundColor: '#9ECE6A', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.9vw', color: '#9AA5CE' }}>Swagger UI:</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.9vw', color: '#9ECE6A' }}>
                  http://localhost:8000/api/docs
                </span>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(224, 175, 104, 0.06)',
                  border: '1px solid rgba(224, 175, 104, 0.15)',
                  borderRadius: '0.4vw',
                  padding: '1.2vh 1.5vw',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1vw',
                }}
              >
                <div style={{ width: '0.5vw', height: '0.5vw', backgroundColor: '#E0AF68', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.9vw', color: '#9AA5CE' }}>Seed data:</span>
                <span style={{ fontSize: '0.9vw', color: '#E0AF68' }}>
                  5 courses, 8 students, 29 feedback entries
                </span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>09</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
