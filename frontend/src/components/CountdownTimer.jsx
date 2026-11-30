import React, { useState, useEffect, useRef } from 'react';
import { Clock, AlertTriangle, AlertOctagon } from 'lucide-react';
import api from '../services/api';

const CountdownTimer = ({ attemptId, initialRemainingSeconds = 0, onExpire, onWarningFiveMin, onWarningOneMin }) => {
  const [secondsLeft, setSecondsLeft] = useState(Math.max(0, Math.floor(initialRemainingSeconds)));
  const [hasWarnedFiveMin, setHasWarnedFiveMin] = useState(false);
  const [hasWarnedOneMin, setHasWarnedOneMin] = useState(false);
  const [showWarningBanner, setShowWarningBanner] = useState(null); 
  const timerRef = useRef(null);
  const hasExpiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  const onWarningFiveMinRef = useRef(onWarningFiveMin);
  const onWarningOneMinRef = useRef(onWarningOneMin);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    onWarningFiveMinRef.current = onWarningFiveMin;
  }, [onWarningFiveMin]);

  useEffect(() => {
    onWarningOneMinRef.current = onWarningOneMin;
  }, [onWarningOneMin]);

  const triggerExpire = () => {
    if (hasExpiredRef.current) return;
    hasExpiredRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    if (onExpireRef.current) onExpireRef.current();
  };

  useEffect(() => {
    hasExpiredRef.current = false;
    const initial = Math.max(0, Math.floor(initialRemainingSeconds));
    setSecondsLeft(initial);

    if (initial <= 0) {
      triggerExpire();
      return;
    }

    const syncWithServer = async () => {
      try {
        if (!attemptId || hasExpiredRef.current) return;
        const res = await api.get(`/assessments/attempts/${attemptId}/timer`);
        if (res.data.success) {
          const serverRemaining = Math.max(0, Math.floor(res.data.remainingSeconds || 0));
          setSecondsLeft(serverRemaining);
          if (serverRemaining <= 0 || res.data.isExpired) {
            triggerExpire();
          }
        }
      } catch (err) {
        console.error('Timer sync error:', err);
      }
    };

    const syncInterval = setInterval(syncWithServer, 15000);
    return () => clearInterval(syncInterval);
  }, [attemptId, initialRemainingSeconds]);

  useEffect(() => {
    if (hasExpiredRef.current) return;

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          triggerExpire();
          return 0;
        }

        const next = prev - 1;

        if (next <= 300 && next > 298 && !hasWarnedFiveMin) {
          setHasWarnedFiveMin(true);
          setShowWarningBanner('five_min');
          if (onWarningFiveMinRef.current) onWarningFiveMinRef.current();
        }

        if (next <= 60 && next > 58 && !hasWarnedOneMin) {
          setHasWarnedOneMin(true);
          setShowWarningBanner('one_min');
          if (onWarningOneMinRef.current) onWarningOneMinRef.current();
        }

        return next;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [attemptId, hasWarnedFiveMin, hasWarnedOneMin]);

  const formatTime = (totalSeconds) => {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(s / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const isCritical = secondsLeft <= 60;
  const isWarning = secondsLeft <= 300 && !isCritical;

  let timerClass = 'timer-normal';
  if (isCritical) {
    timerClass = 'timer-critical';
  } else if (isWarning) {
    timerClass = 'timer-warning';
  }

  return (
    <>
      <div className={`timer-container ${timerClass}`} title="Server-enforced assessment deadline">
        {isCritical ? (
          <AlertOctagon size={20} className="animate-spin" />
        ) : isWarning ? (
          <AlertTriangle size={20} />
        ) : (
          <Clock size={20} />
        )}
        <span>{formatTime(secondsLeft)}</span>
      </div>

      {showWarningBanner === 'five_min' && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '16px',
          maxWidth: 'calc(100vw - 32px)',
          background: '#fffbeb',
          border: '1.5px solid #fde68a',
          color: '#92400e',
          padding: '1rem 1.25rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          zIndex: 99
        }}>
          <AlertTriangle size={24} color="#f59e0b" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700 }}>5 Minutes Remaining!</div>
            <div style={{ fontSize: '0.85rem' }}>Please review your answers and prepare to submit.</div>
          </div>
          <button
            onClick={() => setShowWarningBanner(null)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#92400e', marginLeft: '0.5rem' }}
          >
            ×
          </button>
        </div>
      )}

      {showWarningBanner === 'one_min' && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '16px',
          maxWidth: 'calc(100vw - 32px)',
          background: '#fef2f2',
          border: '1.5px solid #fecaca',
          color: '#991b1b',
          padding: '1.1rem 1.35rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px -5px rgba(239,68,68,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          zIndex: 99,
          animation: 'pulse-red 1s infinite'
        }}>
          <AlertOctagon size={26} color="#ef4444" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 800 }}>1 Minute Remaining – Urgency!</div>
            <div style={{ fontSize: '0.85rem' }}>The assessment will automatically submit when the timer reaches zero.</div>
          </div>
          <button
            onClick={() => setShowWarningBanner(null)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#991b1b', marginLeft: '0.5rem' }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
};

export default CountdownTimer;
