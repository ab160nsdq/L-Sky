import { NextResponse } from 'next/server';
import { addSignup, getSignupCount, WAITLIST_BASELINE } from '@/lib/db';

export const dynamic = 'force-dynamic'; // always read live count, never cache

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  try {
    const real = await getSignupCount();
    return NextResponse.json({ count: WAITLIST_BASELINE + real });
  } catch {
    return NextResponse.json({ count: WAITLIST_BASELINE });
  }
}

export async function POST(request) {
  let email;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  email = (email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  try {
    await addSignup(email);
    const real = await getSignupCount();
    return NextResponse.json({ ok: true, count: WAITLIST_BASELINE + real });
  } catch {
    return NextResponse.json(
      { error: 'Could not reach the database. Try again shortly.' },
      { status: 500 }
    );
  }
}
