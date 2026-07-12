export default function Slide10Summary() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#1A1B26',
        fontFamily: "'Inter', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#C0CAF5',
        position: 'relative',
        background: 'radial-gradient(ellipse at center, rgba(122, 162, 247, 0.08) 0%, transparent 65%), #1A1B26',
      }}
    >
      {/* Logo mark */}
      <div
        style={{
          width: '4vw',
          height: '4vw',
          backgroundColor: '#7AA2F7',
          borderRadius: '1vw',
          marginBottom: '3.5vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '1.8vw',
            height: '1.8vw',
            backgroundColor: '#1A1B26',
            borderRadius: '0.5vw',
          }}
        />
      </div>

      <h1
        style={{
          fontSize: '5vw',
          fontWeight: 800,
          color: '#FFFFFF',
          margin: '0 0 2vh 0',
          letterSpacing: '-0.02em',
          textAlign: 'center',
        }}
      >
        Summary
      </h1>

      <p
        style={{
          fontSize: '1.3vw',
          color: '#9AA5CE',
          margin: '0 0 5vh 0',
          textAlign: 'center',
          maxWidth: '40vw',
          lineHeight: 1.6,
        }}
      >
        A production-ready REST API with a typed React frontend, built end-to-end for this examiner demo.
      </p>

      {/* 6 summary points in 2x3 grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2vh 3vw',
          maxWidth: '60vw',
          width: '100%',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            20+ REST Endpoints
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            Full CRUD for 4 entities: Student, Course, FeedbackCategory, Feedback
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            Pydantic v2 Validation
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            Bad data never reaches the database — 422 errors with clear messages
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            Sorting, Filters, Pagination
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            Every list endpoint supports sort_by, sort_order, and typed query filters
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            Typed Frontend Codegen
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            OpenAPI spec drives Orval v8 — zero hand-written API calls in React
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            Live Analytics
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            Sentiment distribution, rating breakdown, top courses by avg rating
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '0.5vw',
            padding: '2vh 2vw',
          }}
        >
          <div style={{ fontSize: '1.1vw', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.6vh' }}>
            Production Patterns
          </div>
          <div style={{ fontSize: '0.95vw', color: '#9AA5CE', lineHeight: 1.5 }}>
            DI, composite indexes, CORS, modular routers, auto Swagger UI
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: '4vh',
          left: '6vw',
          right: '6vw',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>10</div>
        <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
      </div>
    </div>
  );
}
