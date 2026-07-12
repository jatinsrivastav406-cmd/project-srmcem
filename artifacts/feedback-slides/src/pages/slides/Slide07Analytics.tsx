import { Sidebar } from '../../components/Sidebar';

function EndpointBlock({
  method,
  path,
  color,
}: {
  method: string;
  path: string;
  color: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '1vh 1.5vw',
        backgroundColor: `${color}12`,
        border: `1px solid ${color}30`,
        borderRadius: '0.4vw',
        width: 'fit-content',
        marginBottom: '1.5vh',
      }}
    >
      <div
        style={{
          fontSize: '1vw',
          fontWeight: 700,
          color,
          marginRight: '1.2vw',
          fontFamily: "'DM Mono', monospace",
        }}
      >
        {method}
      </div>
      <div style={{ fontSize: '0.95vw', color: '#FFFFFF', fontFamily: "'DM Mono', monospace" }}>{path}</div>
    </div>
  );
}

export default function Slide07Analytics() {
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
      <Sidebar active="analytics" />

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
          Analytics Endpoints
        </h1>
        <p style={{ fontSize: '1.15vw', color: '#9AA5CE', margin: '0 0 3vh 0', lineHeight: 1.5 }}>
          Two stats endpoints aggregate rating distributions, sentiment breakdown, and top courses.
        </p>

        {/* Two columns */}
        <div style={{ display: 'flex', gap: '3vw', flex: 1, minHeight: 0 }}>
          {/* Global stats */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <EndpointBlock method="GET" path="/api/v1/feedback/stats" color="#9ECE6A" />
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2vh 1.8vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.9vw',
                lineHeight: 1.65,
                flex: 1,
              }}
            >
              <div style={{ color: '#C0CAF5' }}>{`{`}</div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"total_feedback"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>29</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"average_rating"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>4.1</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"recent_count"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>12</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"sentiment_distribution"</span>: {`{`}
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#9ECE6A' }}>"positive"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>21</span>,
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#E0AF68' }}>"neutral"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>6</span>,
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#FF9E64' }}>"negative"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>3</span>
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>{`},`}</div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"rating_distribution"</span>: {`{`}
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"5"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>12</span>,{' '}
                <span style={{ color: '#7AA2F7' }}>"4"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>9</span>,{' '}
                <span style={{ color: '#7AA2F7' }}>"3"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>5</span>, ...
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>{`},`}</div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"top_courses"</span>:{' '}
                <span style={{ color: '#C0CAF5' }}>[...ordered by avg rating]</span>
              </div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>
          </div>

          {/* Per-course stats */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <EndpointBlock method="GET" path="/api/v1/courses/{id}/stats" color="#E0AF68" />
            <div
              style={{
                backgroundColor: '#16161E',
                borderRadius: '0.5vw',
                padding: '2vh 1.8vw',
                border: '1px solid rgba(255,255,255,0.05)',
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.9vw',
                lineHeight: 1.65,
                flex: 1,
              }}
            >
              <div style={{ color: '#C0CAF5' }}>{`{`}</div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"course_id"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"course_code"</span>:{' '}
                <span style={{ color: '#9ECE6A' }}>"CS101"</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"average_rating"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>4.5</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"feedback_count"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>8</span>,
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"sentiment_distribution"</span>: {`{`}
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#9ECE6A' }}>"positive"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>6</span>,
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#E0AF68' }}>"neutral"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>2</span>,
              </div>
              <div style={{ paddingLeft: '3vw', color: '#C0CAF5' }}>
                <span style={{ color: '#FF9E64' }}>"negative"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>0</span>
              </div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>{`},`}</div>
              <div style={{ paddingLeft: '1.5vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"rating_distribution"</span>:{' '}
                <span style={{ color: '#C0CAF5' }}>{`{ "5": 5, "4": 3, ... }`}</span>
              </div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2.5vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>07</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
