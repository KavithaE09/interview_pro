import React from 'react';
import { LogOut } from 'lucide-react';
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
        .nav-user-card {
          display: flex;
          align-items: center;
          gap: 0;
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(15,23,42,0.07);
          transition: box-shadow 0.18s;
        }
        .nav-user-card:hover {
          box-shadow: 0 3px 10px rgba(15,23,42,0.11);
        }
        .nav-user-identity {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.4rem 0.9rem 0.4rem 0.4rem;
        }
        .nav-avatar-circle {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5 0%, #818cf8 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.82rem;
          flex-shrink: 0;
          letter-spacing: 0.01em;
        }
        .nav-user-texts {
          display: flex;
          flex-direction: column;
          gap: 1px;
          line-height: 1;
        }
        .nav-user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
        }
        .nav-user-role {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #4f46e5;
        }
        .nav-user-role.candidate-role {
          color: #0891b2;
        }
        .nav-divider-vert {
          width: 1.5px;
          align-self: stretch;
          background: #e2e8f0;
        }
        .nav-logout-btn {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0 0.9rem;
          height: 100%;
          min-height: 46px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.78rem;
          font-weight: 700;
          color: #64748b;
          transition: all 0.15s ease;
          white-space: nowrap;
        }
        .nav-logout-btn:hover {
          color: #e11d48;
          background: #fff1f2;
        }
        .nav-logout-btn svg {
          transition: transform 0.15s;
        }
        .nav-logout-btn:hover svg {
          transform: translateX(2px);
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
          <div className="nav-user-card">
            <div className="nav-user-identity">
              <div className="nav-avatar-circle">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="nav-user-texts">
                <span className="nav-user-name">{user.name}</span>
                <span className={`nav-user-role ${isAdmin ? '' : 'candidate-role'}`}>
                  {isAdmin ? 'Admin' : 'Candidate'}
                </span>
              </div>
            </div>

            <div className="nav-divider-vert" />

            <button
              type="button"
              onClick={logout}
              className="nav-logout-btn"
              title="Sign Out"
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
