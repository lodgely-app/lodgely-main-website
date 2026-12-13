'use client';

import React, { useEffect } from 'react';

/**
 * Environment marker — makes it obvious when you're NOT on production.
 *
 * Driven by NEXT_PUBLIC_APP_ENV in the app's .env file:
 *   staging        → STAGING (amber)
 *   local          → LOCAL   (blue)
 *   production / unset / anything else → renders nothing
 *
 * Shows: a thin bar across the top of the screen, a small tab hanging from it,
 * and a prefix on the browser tab title. Nothing is clickable, so it can't
 * block the UI underneath.
 *
 * Self-contained (no imports besides React) so it can be copied to the other
 * frontend apps as-is.
 */

type Env = { label: string; color: string; text: string };

function detectEnv(): Env | null {
  const env = (process.env.NEXT_PUBLIC_APP_ENV || '').trim().toLowerCase();
  if (env === 'staging') {
    return { label: 'STAGING', color: '#F59E0B', text: '#1b2138' };
  }
  if (env === 'local' || env === 'development') {
    return { label: 'LOCAL', color: '#3B82F6', text: '#ffffff' };
  }
  return null;
}

export function EnvironmentBadge() {
  const env = detectEnv();

  useEffect(() => {
    if (!env) return;
    const prefix = `[${env.label}] `;
    if (!document.title.startsWith(prefix)) document.title = prefix + document.title;
  }, [env]);

  if (!env) return null;

  return (
    <div aria-hidden style={styles.wrap}>
      <div style={{ ...styles.bar, background: env.color }} />
      <div style={{ ...styles.tab, background: env.color, color: env.text }}>
        <span style={{ ...styles.dot, background: env.text }} />
        {env.label}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2147483000,
    pointerEvents: 'none',
    display: 'flex',
    justifyContent: 'center',
  },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  tab: {
    marginTop: 3,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '3px 12px 4px',
    borderRadius: '0 0 8px 8px',
    fontFamily: 'inherit',
    fontSize: 10.5,
    fontWeight: 700,
    letterSpacing: '0.12em',
    lineHeight: 1.2,
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    opacity: 0.95,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    opacity: 0.8,
  },
};
