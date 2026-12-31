
import { Link } from 'react-router-dom';
import { ArrowLeft, Construction, LayoutDashboard } from 'lucide-react';

function ComingSoonPage({ title, description }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background: 'var(--color-background)'
      }}
    >
      <section
        style={{
          width: 'min(100%, 480px)',
          padding: '36px 28px',
          textAlign: 'center',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '18px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div
          style={{
            width: '58px',
            height: '58px',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 20px',
            borderRadius: '15px',
            background: 'var(--color-primary-soft)',
            color: '#689b25'
          }}
        >
          <Construction size={27} />
        </div>

        <span
          style={{
            color: '#689b25',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1.4px'
          }}
        >
          DEVELOPMENT IN PROGRESS
        </span>

        <h1 style={{ margin: '12px 0', fontSize: '26px' }}>
          {title}
        </h1>

        <p style={{ fontSize: '13px', lineHeight: 1.7 }}>
          {description ||
            'This module is included in the application plan and will be implemented in its development phase.'}
        </p>

        <Link
          to="/dashboard"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '9px',
            minHeight: '44px',
            marginTop: '24px',
            padding: '0 18px',
            borderRadius: '9px',
            background: 'var(--color-primary)',
            color: '#19200f',
            fontSize: '12px',
            fontWeight: 700
          }}
        >
          <LayoutDashboard size={17} />
          Back to Dashboard
        </Link>
      </section>
    </main>
  );
}

export default ComingSoonPage;
