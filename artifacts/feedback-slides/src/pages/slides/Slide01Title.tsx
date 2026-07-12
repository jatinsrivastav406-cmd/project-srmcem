import { Sidebar } from '../../components/Sidebar';

export default function Slide01Title() {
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
      <Sidebar active="overview" />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          padding: '8vh 6vw',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: '1vw',
            color: '#7AA2F7',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: 600,
            marginBottom: '2vh',
          }}
        >
          API Reference
        </div>

        <h1
          style={{
            fontSize: '4.5vw',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 2vh 0',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          Student Feedback
          <br />
          System
        </h1>

        <p
          style={{
            fontSize: '1.3vw',
            color: '#9AA5CE',
            lineHeight: 1.6,
            maxWidth: '38vw',
            margin: '0 0 4vh 0',
            fontWeight: 400,
          }}
        >
          A full-stack REST API built with Python FastAPI + React — submitted as an examiner demo project.
        </p>

        {/* GET endpoint badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5vh 2vw',
            backgroundColor: 'rgba(158, 206, 106, 0.1)',
            border: '1px solid rgba(158, 206, 106, 0.2)',
            borderRadius: '0.5vw',
            marginBottom: '3.5vh',
            width: 'fit-content',
          }}
        >
          <div
            style={{
              fontSize: '1.1vw',
              fontWeight: 700,
              color: '#9ECE6A',
              marginRight: '1.5vw',
              fontFamily: "'DM Mono', monospace",
            }}
          >
            GET
          </div>
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontFamily: "'DM Mono', monospace" }}>
            /api/v1/feedback/stats
          </div>
        </div>

        {/* Request / Response */}
        <div style={{ display: 'flex', gap: '3vw' }}>
          {/* Request */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <div
              style={{
                fontSize: '1.1vw',
                fontWeight: 600,
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '1vh',
              }}
            >
              Request
            </div>
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2.5vh 2vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '1vw',
                lineHeight: 1.7,
              }}
            >
              <div style={{ color: '#7AA2F7' }}>
                curl <span style={{ color: '#C0CAF5' }}>-X GET</span> \
              </div>
              <div style={{ color: '#E0AF68', paddingLeft: '2vw' }}>
                "http://localhost:8000/api/v1/feedback/stats"
              </div>
            </div>
          </div>

          {/* Response */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2vh' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '1vh',
              }}
            >
              <div style={{ fontSize: '1.1vw', fontWeight: 600, color: '#FFFFFF' }}>Response</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5vw' }}>
                <div style={{ width: '0.6vw', height: '0.6vw', backgroundColor: '#9ECE6A', borderRadius: '50%' }} />
                <div style={{ fontSize: '0.9vw', fontFamily: "'DM Mono', monospace", color: '#9ECE6A' }}>200 OK</div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2.5vh 2vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '1vw',
                lineHeight: 1.7,
              }}
            >
              <div style={{ color: '#C0CAF5' }}>{`{`}</div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"total_feedback"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>29</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"average_rating"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>4.1</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"sentiment_distribution"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>{`{ "positive": 21, ... }`}</span>
              </div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>01</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
