import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ assessmentTitle = null, timerComponent = null }) => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <header className="top-navbar">
      <style>{`
        @media (max-width: 768px) {
          .nav-brand-logo {
            height: 34px !important;
            max-width: 130px !important;
          }
          .nav-welcome-text {
            font-size: 0.8rem !important;
          }
          .nav-divider {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .nav-brand-logo {
            height: 28px !important;
            max-width: 110px !important;
          }
          .nav-welcome-text {
            display: none !important;
          }
        }
        .nav-signout-btn {
          background: #fff1f2;
          color: #e11d48;
          border: 1px solid #fecdd3;
          border-radius: 999px;
          padding: 0.4rem 0.95rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          cursor: pointer;
          transition: all 0.18s ease;
          white-space: nowrap;
        }
        .nav-signout-btn:hover {
          background: #ffe4e6;
          border-color: #fda4af;
          color: #be123c;
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(225, 29, 72, 0.14);
        }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        {assessmentTitle ? (
          <div>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
              Live Assessment Session
            </div>
            <h2 style={{ fontSize: '1.05rem', color: 'var(--text-main)', margin: 0 }}>{assessmentTitle}</h2>
          </div>
        ) : (
          <div className="nav-welcome-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Welcome,
            </span>
            <span style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.875rem' }}>
              {user?.name}
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {timerComponent}

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              className="navbar-user"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '999px',
                padding: '0.28rem 0.85rem 0.28rem 0.32rem'
              }}
            >
              <div
                className="user-avatar"
                style={{
                  width: '32px',
                  height: '32px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                  boxShadow: '0 2px 6px rgba(79, 70, 229, 0.28)'
                }}
              >
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="user-info" style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                <span className="user-name" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                  {user.name}
                </span>
                <span
                  className={`user-role-badge ${isAdmin ? 'role-admin' : 'role-candidate'}`}
                  style={{ fontSize: '0.65rem', padding: '1px 7px', width: 'fit-content', lineHeight: 1.3 }}
                >
                  {user.role}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              className="nav-signout-btn"
              title="Sign Out"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
