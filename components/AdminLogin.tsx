'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BrandLogo } from './BrandLogo';

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('/api/admin/me', { cache: 'no-store' })
      .then(r => r.json())
      .then(data => {
        if (!alive) return;
        if (data.authenticated) {
          router.replace('/admin');
          return;
        }
        setShowDemo(Boolean(data.usingDefaultPassword));
      })
      .catch(() => {
        /* ignore; user can still try to sign in */
      })
      .finally(() => {
        if (alive) setChecking(false);
      });
    return () => {
      alive = false;
    };
  }, [router]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!password) {
      setError('Enter the dashboard password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        router.replace('/admin');
        router.refresh();
      } else {
        setError(data.error || 'Could not sign in. Please try again.');
        setLoading(false);
      }
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-shell">
        <section className="login-art">
          <div className="login-art-bg" aria-hidden="true">
            <span>CHRISTIE</span>
          </div>
          <div className="login-brand">
            <BrandLogo variant="light" />
          </div>
          <div className="login-art-copy">
            <p className="kicker kicker-light">PRIVATE AREA</p>
            <h2>Every copy on the shelf, every order in the post.</h2>
            <p>
              Manage titles, prices and stock. Follow each order from “new” to “delivered”. Changes appear on the
              storefront at once.
            </p>
          </div>
          <blockquote className="login-quote">
            “The impossible could not have happened, therefore the impossible must be possible in spite of
            appearances.”
            <cite>— Hercule Poirot, Murder on the Orient Express</cite>
          </blockquote>
          <Link href="/" className="login-back">
            ← Back to the bookshop
          </Link>
        </section>

        <section className="login-panel">
          <p className="login-eyebrow">BOOKSELLER DASHBOARD</p>
          <h1>Sign in</h1>
          <p className="login-sub">Enter the shop password to open the stockroom and order book.</p>

          <form onSubmit={submit} noValidate>
            <label className="af-field">
              <span>Dashboard password</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                disabled={loading || checking}
              />
            </label>
            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}
            <button type="submit" className="login-submit" disabled={loading || checking}>
              {loading || checking ? 'Checking…' : 'Open the dashboard'}
            </button>
          </form>

          {showDemo && (
            <p className="login-demo">
              <strong>Demo mode.</strong> The password is <code>christie-admin</code>. Set{' '}
              <code>ADMIN_PASSWORD</code> and <code>ADMIN_SECRET</code> in your environment before going live.
            </p>
          )}

          <p className="login-fine">
            Protected by a signed, HTTP-only session cookie. Sessions last seven days.
            <br />
            Designed &amp; developed by Mahmoud Atya Kasem · 2025
          </p>
        </section>
      </div>
    </div>
  );
}
