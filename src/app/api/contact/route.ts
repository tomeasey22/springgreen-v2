import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { firstName, lastName, email, phone, service, message } = body

  // Validate required fields
  if (!firstName || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // ── Option A: Formspree (recommended for beginners) ──────────────────
  // Sign up at formspree.io, create a form, paste your ID in .env.local
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID
  if (formspreeId) {
    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, email, phone, service, message }),
    })
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
    }
    return NextResponse.json({ success: true })
  }

  // ── Option B: No email service connected yet ──────────────────────────
  // Log to console during development so you can see submissions
  console.log('📬 New enquiry:', { firstName, lastName, email, phone, service, message })
  return NextResponse.json({ success: true })
}
