import { Sidebar } from '../../components/Sidebar';

function ModelCard({
  name,
  color,
  fields,
}: {
  name: string;
  color: string;
  fields: string[];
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
        gap: '1.2vh',
      }}
    >
      {/* Model name */}
      <div
        style={{
          fontSize: '1.05vw',
          fontWeight: 700,
          color,
          fontFamily: "'DM Mono', monospace",
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          paddingBottom: '1vh',
        }}
      >
        class {name}(Base):
      </div>
      {/* Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5vh' }}>
        {fields.map((field, i) => (
          <div
            key={i}
            style={{ fontSize: '0.9vw', color: '#9AA5CE', fontFamily: "'DM Mono', monospace", lineHeight: 1.5 }}
          >
            {field}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Slide04DataModels() {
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
      <Sidebar active="datamodels" />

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
          Backend
        </div>
        <h1
          style={{
            fontSize: '3.8vw',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 3vh 0',
            letterSpacing: '-0.02em',
          }}
        >
          Data Models
        </h1>

        {/* 2x2 grid of model cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2vh 2.5vw',
            flex: 1,
          }}
        >
          <ModelCard
            name="Student"
            color="#7AA2F7"
            fields={[
              'id          → Integer (PK)',
              'name        → String',
              'email       → String (unique)',
              'student_number → String (unique)',
              'department  → String',
              'created_at  → DateTime',
            ]}
          />
          <ModelCard
            name="Course"
            color="#9ECE6A"
            fields={[
              'id          → Integer (PK)',
              'code        → String (unique)',
              'name        → String',
              'instructor  → String',
              'semester    → String',
              'year        → Integer',
            ]}
          />
          <ModelCard
            name="FeedbackCategory"
            color="#E0AF68"
            fields={[
              'id          → Integer (PK)',
              'name        → String (unique)',
              'description → String',
              'created_at  → DateTime',
            ]}
          />
          <ModelCard
            name="Feedback"
            color="#FF9E64"
            fields={[
              'id          → Integer (PK)',
              'student_id  → FK → Student',
              'course_id   → FK → Course',
              'category_id → FK → FeedbackCategory',
              'rating      → Integer (1–5)',
              'sentiment   → Literal[positive|neutral|negative]',
            ]}
          />
        </div>

        <div style={{ marginTop: '2.5vh', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1vw', color: '#565F89', fontWeight: 500 }}>04</div>
          <div style={{ fontSize: '0.9vw', color: '#565F89' }}>Student Feedback System</div>
        </div>
      </div>
    </div>
  );
}
