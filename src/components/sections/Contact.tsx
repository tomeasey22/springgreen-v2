'use client'

import { useState } from 'react'

const SERVICES = [
  'Garden Makeover',
  'Regular Maintenance',
  'Garden Clearance',
  'Patio / Hard Landscaping',
  'Turf / Lawn Care',
  'Fencing',
  'Hedge Trimming',
  'Plant Selection & Supply',
  'Not Sure — Advice Needed',
]

export default function Contact({ settings }: { settings: any }) {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', service: SERVICES[0], message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const set = (k: string) => (e: any) => setForm(f => ({ ...f, [k]: e.target.value }))

  async function submit() {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">

          {/* Info */}
          <div>
            <span className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-green block mb-2">
              Contact Us
            </span>
            <h2 className="font-condensed font-black tracking-tight text-[clamp(1.75rem,4vw,2.5rem)] text-brand-black uppercase leading-[1.1]">
              Let's talk about<br/>your garden.
            </h2>
            <p className="text-gray-500 text-sm leading-[1.75] mt-4">
              Fill in the form and we'll be back in touch within one working day to arrange your free site visit.
              No obligation, no hard sell — just honest advice.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {[
                { icon: '📞', text: settings.phone },
                { icon: '✉️', text: settings.email },
                { icon: '🕐', text: settings.hours },
              ].filter(d => d.text).map(d => (
                <div key={d.text} className="flex items-start gap-3 text-sm text-brand-black">
                  <div className="w-9 h-9 bg-green flex items-center justify-center text-sm text-cream flex-shrink-0">
                    {d.icon}
                  </div>
                  <span className="mt-1.5">{d.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div>
            {status === 'success' ? (
              <div className="bg-brand-white border-l-4 border-green p-10 text-center">
                <div className="text-4xl mb-4">🌿</div>
                <h3 className="font-condensed font-black tracking-tight text-xl text-brand-black">Thanks! We'll be in touch shortly.</h3>
                <p className="text-sm text-gray-500 mt-2">Usually within one working day.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First Name">
                    <input value={form.firstName} onChange={set('firstName')} placeholder="Jane" />
                  </Field>
                  <Field label="Last Name">
                    <input value={form.lastName} onChange={set('lastName')} placeholder="Smith" />
                  </Field>
                </div>
                <Field label="Email Address">
                  <input type="email" value={form.email} onChange={set('email')} placeholder="jane@example.com" />
                </Field>
                <Field label="Phone Number">
                  <input type="tel" value={form.phone} onChange={set('phone')} placeholder="07700 900 000" />
                </Field>
                <Field label="Service Required">
                  <select value={form.service} onChange={set('service')}>
                    {SERVICES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Tell Us About Your Garden">
                  <textarea
                    value={form.message}
                    onChange={set('message')}
                    rows={4}
                    placeholder="A few words about what you need — size of garden, what's there now, what you'd like…"
                  />
                </Field>

                {status === 'error' && (
                  <p className="text-red-600 text-sm">Something went wrong — please try again or call us directly.</p>
                )}

                <button
                  onClick={submit}
                  disabled={status === 'sending'}
                  className="w-full py-4 bg-brand-black hover:bg-green-dark text-cream
                             font-condensed font-bold text-[0.85rem] tracking-[0.14em] uppercase
                             transition-colors duration-300 border-2 border-brand-black hover:border-green-dark
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending…' : 'Send Enquiry →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// Reusable field wrapper
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-condensed font-bold text-[0.72rem] tracking-[0.12em] uppercase text-brand-black">
        {label}
      </label>
      <div className="[&_input]:w-full [&_input]:px-4 [&_input]:py-3 [&_input]:border-[1.5px] [&_input]:border-black/15
                      [&_input]:bg-brand-white [&_input]:text-sm [&_input]:font-body [&_input]:outline-none
                      [&_input]:focus:border-green [&_input]:transition-colors
                      [&_select]:w-full [&_select]:px-4 [&_select]:py-3 [&_select]:border-[1.5px] [&_select]:border-black/15
                      [&_select]:bg-brand-white [&_select]:text-sm [&_select]:font-body [&_select]:outline-none
                      [&_select]:focus:border-green [&_select]:transition-colors
                      [&_textarea]:w-full [&_textarea]:px-4 [&_textarea]:py-3 [&_textarea]:border-[1.5px] [&_textarea]:border-black/15
                      [&_textarea]:bg-brand-white [&_textarea]:text-sm [&_textarea]:font-body [&_textarea]:outline-none
                      [&_textarea]:focus:border-green [&_textarea]:transition-colors [&_textarea]:resize-y">
        {children}
      </div>
    </div>
  )
}
