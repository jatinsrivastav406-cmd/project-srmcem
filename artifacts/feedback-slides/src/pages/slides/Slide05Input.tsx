import { Sidebar } from '../../components/Sidebar';

export default function Slide05Input() {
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
      <Sidebar active="input" />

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
          API Endpoints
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
          INPUT — Submitting Feedback
        </h1>
        <p style={{ fontSize: '1.15vw', color: '#9AA5CE', margin: '0 0 3vh 0', lineHeight: 1.5 }}>
          Send a POST request with a JSON body. Pydantic v2 validates every field before it touches the database.
        </p>

        {/* POST endpoint badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.2vh 1.8vw',
            backgroundColor: 'rgba(122, 162, 247, 0.1)',
            border: '1px solid rgba(122, 162, 247, 0.25)',
            borderRadius: '0.5vw',
            marginBottom: '3vh',
            width: 'fit-content',
          }}
        >
          <div
            style={{
              fontSize: '1.1vw',
              fontWeight: 700,
              color: '#7AA2F7',
              marginRight: '1.5vw',
              fontFamily: "'DM Mono', monospace",
            }}
          >
            POST
          </div>
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontFamily: "'DM Mono', monospace" }}>
            /api/v1/feedback
          </div>
        </div>

        {/* Request body + Response side by side */}
        <div style={{ display: 'flex', gap: '3vw', flex: 1, minHeight: 0 }}>
          {/* Request body */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            <div
              style={{
                fontSize: '1.05vw',
                fontWeight: 600,
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '0.8vh',
              }}
            >
              Request Body
            </div>
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2vh 1.8vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.95vw',
                lineHeight: 1.65,
              }}
            >
              <div style={{ color: '#C0CAF5' }}>{`{`}</div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"student_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"course_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>2</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"category_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"rating"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>5</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"title"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"Great lecture!"</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"comment"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"Very clear explanations."</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"sentiment"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"positive"</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"anonymous"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>false</span>
              </div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>
          </div>

          {/* Response */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '0.8vh',
              }}
            >
              <div style={{ fontSize: '1.05vw', fontWeight: 600, color: '#FFFFFF' }}>Response</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5vw' }}>
                <div style={{ width: '0.6vw', height: '0.6vw', backgroundColor: '#9ECE6A', borderRadius: '50%' }} />
                <div style={{ fontSize: '0.9vw', fontFamily: "'DM Mono', monospace", color: '#9ECE6A' }}>
                  201 Created
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2vh 1.8vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.95vw',
                lineHeight: 1.65,
              }}
            >
              <div style={{ color: '#C0CAF5' }}>{`{`}</div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>30</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"student_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"course_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>2</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"rating"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>5</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"sentiment"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"positive"</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"title"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"Great lecture!"</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"anonymous"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>false</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"created_at"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"2026-07-12T10:30:00Z"</span>
              </div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>

            {/* Validation note */}
            <div
              style={{
                backgroundColor: 'rgba(255, 158, 100, 0.08)',
                border: '1px solid rgba(255, 158, 100, 0.2)',
                borderRadius: '0.4vw',
                padding: '1.2vh 1.5vw',
                fontSize: '0.9vw',
                color: '#FF9E64',
                fontFamily: "'DM Mono', monospace",
              }}
            >
              422 Unprocessable — if rating not in 1–5 or required fields missing
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>05</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
