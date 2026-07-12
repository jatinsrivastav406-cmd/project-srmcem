import { Sidebar } from '../../components/Sidebar';

export default function Slide06Output() {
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
      <Sidebar active="output" />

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
          OUTPUT — Querying Feedback
        </h1>
        <p style={{ fontSize: '1.15vw', color: '#9AA5CE', margin: '0 0 3vh 0', lineHeight: 1.5 }}>
          Paginated, filtered, sorted list. All list endpoints share the same query parameter pattern.
        </p>

        {/* GET endpoint with query params */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.2vh 1.8vw',
            backgroundColor: 'rgba(158, 206, 106, 0.1)',
            border: '1px solid rgba(158, 206, 106, 0.2)',
            borderRadius: '0.5vw',
            marginBottom: '3vh',
            width: 'fit-content',
            maxWidth: '90%',
          }}
        >
          <div
            style={{
              fontSize: '1.05vw',
              fontWeight: 700,
              color: '#9ECE6A',
              marginRight: '1.5vw',
              fontFamily: "'DM Mono', monospace",
              flexShrink: 0,
            }}
          >
            GET
          </div>
          <div style={{ fontSize: '0.95vw', color: '#FFFFFF', fontFamily: "'DM Mono', monospace" }}>
            /api/v1/feedback
            <span style={{ color: '#565F89' }}>?</span>
            <span style={{ color: '#E0AF68' }}>course_id</span>
            <span style={{ color: '#565F89' }}>=2&</span>
            <span style={{ color: '#E0AF68' }}>sentiment</span>
            <span style={{ color: '#565F89' }}>=positive&</span>
            <span style={{ color: '#E0AF68' }}>sort_by</span>
            <span style={{ color: '#565F89' }}>=rating&</span>
            <span style={{ color: '#E0AF68' }}>sort_order</span>
            <span style={{ color: '#565F89' }}>=desc</span>
          </div>
        </div>

        {/* Filters + Response */}
        <div style={{ display: 'flex', gap: '3vw', flex: 1, minHeight: 0 }}>
          {/* Filters */}
          <div style={{ flex: '0 0 22vw', display: 'flex', flexDirection: 'column', gap: '1.5vh' }}>
            <div
              style={{
                fontSize: '1.05vw',
                fontWeight: 600,
                color: '#FFFFFF',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '0.8vh',
              }}
            >
              Query Parameters
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2vh' }}>
              {[
                { param: 'course_id', desc: 'Filter by course' },
                { param: 'student_id', desc: 'Filter by student' },
                { param: 'rating', desc: 'Exact rating (1–5)' },
                { param: 'sentiment', desc: 'positive | neutral | negative' },
                { param: 'category_id', desc: 'Filter by category' },
                { param: 'sort_by', desc: 'Any field name' },
                { param: 'sort_order', desc: 'asc | desc' },
                { param: 'page / page_size', desc: 'Pagination' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1vw', alignItems: 'flex-start' }}>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: '0.85vw',
                      color: '#E0AF68',
                      flexShrink: 0,
                      minWidth: '8vw',
                    }}
                  >
                    {item.param}
                  </span>
                  <span style={{ fontSize: '0.9vw', color: '#9AA5CE' }}>{item.desc}</span>
                </div>
              ))}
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
                <div style={{ fontSize: '0.9vw', fontFamily: "'DM Mono', monospace", color: '#9ECE6A' }}>200 OK</div>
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
                <span style={{ color: '#7AA2F7' }}>"total"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>6</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"page"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,{' '}
                <span style={{ color: '#7AA2F7' }}>"page_size"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>20</span>,{' '}
                <span style={{ color: '#7AA2F7' }}>"pages"</span>:{' '}
                <span style={{ color: '#FF9E64' }}>1</span>,
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>
                <span style={{ color: '#7AA2F7' }}>"items"</span>:{' '}
                <span style={{ color: '#C0CAF5' }}>[</span>
              </div>
              <div
                style={{
                  paddingLeft: '4vw',
                  color: '#C0CAF5',
                  backgroundColor: 'rgba(158, 206, 106, 0.06)',
                  borderLeft: '2px solid rgba(158, 206, 106, 0.3)',
                  marginLeft: '3vw',
                  paddingTop: '0.5vh',
                  paddingBottom: '0.5vh',
                }}
              >
                <div>
                  {`{`}
                  <span style={{ color: '#7AA2F7' }}> "id"</span>:{' '}
                  <span style={{ color: '#FF9E64' }}>12</span>,{' '}
                  <span style={{ color: '#7AA2F7' }}>"rating"</span>:{' '}
                  <span style={{ color: '#FF9E64' }}>5</span>,
                </div>
                <div>
                  <span style={{ color: '#7AA2F7' }}>  "title"</span>:{' '}
                  <span style={{ color: '#9ECE6A' }}>"Great!"</span>,{' '}
                  <span style={{ color: '#7AA2F7' }}>"sentiment"</span>:{' '}
                  <span style={{ color: '#9ECE6A' }}>"positive"</span>
                </div>
                <div>{`}`}</div>
              </div>
              <div style={{ paddingLeft: '2vw', color: '#C0CAF5' }}>]</div>
              <div style={{ color: '#C0CAF5' }}>{`}`}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>06</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
