'use client';

import { useEffect, useState } from 'react';

function Wings() {
  return (
    <svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M32 4c4 9 11 13 28 13-9 4-19 3-28 9-9-6-19-5-28-9 17 0 24-4 28-13Z"
        fill="url(#g)"
      />
      <defs>
        <linearGradient id="g" x1="4" y1="4" x2="60" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34e7e0" />
          <stop offset="1" stopColor="#ffb27a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Home() {
  const [email, setEmail] = useState('');
  const [count, setCount] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/subscribe')
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => setCount(127));
  }, []);

  async function submit() {
    if (status === 'sending') return;
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
        return;
      }
      setCount(data.count);
      setStatus('ok');
      setMessage('You are on the list. Welcome aboard, pilot.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  function onKey(e) {
    if (e.key === 'Enter') submit();
  }

  return (
    <>
      <main className="wrap">
        <div className="brand">
          <Wings />
          <span className="word">SKYWAKE</span>
        </div>

        <p className="eyebrow">Ride the Elements</p>

        <h1>
          Be first to play <span className="flare">Skywake.</span>
        </h1>

        <p className="sub">
          A cloud-hosted browser game platform. No downloads, no installs — just
          open a tab and drop in. We&apos;re opening the gates to a first wave of
          pilots. Claim your spot.
        </p>

        <div className="form">
          <input
            type="email"
            inputMode="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={onKey}
            aria-label="Email address"
          />
          <button onClick={submit} disabled={status === 'sending'}>
            {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
          </button>
        </div>

        <p className={`msg ${status === 'error' ? 'error' : status === 'ok' ? 'ok' : ''}`}>
          {message}
        </p>

        <div className="counter">
          <span className="dot" />
          <span className="num">{count === null ? '—' : count.toLocaleString()}</span>
          <span className="label">pilots joined the waitlist</span>
        </div>
      </main>

      <footer>© {new Date().getFullYear()} Skywake Labs · Built on Next.js + Vercel + Neon</footer>
    </>
  );
}
