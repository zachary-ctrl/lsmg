import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/studios')({
  component: StudiosHirePage,
  head: () => ({
    meta: [
      { title: 'Hire LSMG Studios | Event Recaps and Brand Shoots' },
      {
        name: 'description',
        content: 'LSMG Studios shoots event recaps and brand shoots for companies, venues, artists and labels. See what each offer includes, turnaround and revisions, and send an inquiry.',
      },
    ],
  }),
})

const offers = [
  {
    tag: 'Event recap',
    name: 'Event Recap',
    for: 'Launch parties, showcases, festivals, panels, fashion shows and openings.',
    gets: ['1 photographer and 1 videographer, up to 4 hours on site', '75 or more edited photos in an online gallery, sized for web and print', 'A 60 to 90 second recap film in 16:9', '3 vertical cuts in 9:16 for Reels, TikTok and Shorts', '10 social selects the morning after the event', 'Licensed music from our library on every cut'],
    turn: '10 selects within 24 hours. Full gallery in 3 business days. Film and cuts in 5 business days.',
    rev: '2 rounds of notes on the film and cuts. 1 round of photo re-edits, up to 10 images.',
    extra: ['Extra hours on site', 'A second photographer or videographer', 'On-camera interviews or a host', 'Rush film delivery in 48 hours', 'Raw footage and unedited photos', 'Travel outside the Dallas area', 'Music you license yourself'],
  },
  {
    tag: 'Brand shoot',
    name: 'Brand Shoot',
    for: 'Product drops, lookbooks, campaign stills, founder portraits and social content.',
    gets: ['A creative call, plus a one-page mood board and shot list', '1 photographer and 1 assistant, up to 4 hours on set', 'A proof gallery of every usable frame to pick from', '30 retouched final images, sized for web, social and print', '1 behind-the-scenes vertical clip', 'Use on your organic social and website for 1 year'],
    turn: 'Proofs within 48 hours. Finals 7 business days after you send your picks.',
    rev: '1 round of retouch notes on each final image.',
    extra: ['Models from the LSMG roster, booked separately', 'Stylist, hair and makeup', 'Studio rental, props and wardrobe', 'Paid ads, print, billboard or longer usage', 'More retouched images', 'Video production beyond the BTS clip', 'Travel outside the Dallas area'],
  },
]

const pkgs = [
  {
    name: 'Sample A: Launch night recap',
    who: 'Example: a streetwear store opening a new location, 3 hours on a Friday night.',
    steps: [['Week before', '15-minute call, run of show and must-get shots'], ['Event night', 'Photo and video on site, 7 to 10 PM'], ['Next morning', '10 social selects for the brand to post'], ['Day 3', 'Full gallery of 80 photos'], ['Day 5', 'Recap film plus 3 vertical cuts, then 2 rounds of notes']],
    rows: [['Event Recap, base', 'Up to 4 hours, photo and video'], ['Add-on: 2 on-camera interviews', 'Owner and a guest, used in the film'], ['Add-on: rush film', 'Recap film in 48 hours instead of 5 days']],
  },
  {
    name: 'Sample B: Capsule drop brand shoot',
    who: 'Example: a clothing brand shooting 6 looks for a product page and Instagram.',
    steps: [['2 weeks out', 'Creative call, mood board and shot list'], ['Shoot day', 'Half day on set with 2 roster models'], ['Day 2', 'Proof gallery sent for picks'], ['Picks + 7 days', '30 retouched finals and 1 BTS clip'], ['After delivery', '1 round of retouch notes per image']],
    rows: [['Brand Shoot, base', 'Half day, 30 finals, 1 year organic use'], ['Add-on: 2 LSMG roster models', 'Booked through LSMG talent'], ['Add-on: hair and makeup', '1 artist for the half day'], ['Add-on: paid ads usage', 'Run the images in ads for 6 months']],
  },
]

const work = [
  { k: 'Event coverage · Fashion', t: 'Runway 7 at New York Fashion Week', d: 'Runway coverage that became a 37-page LEDGERA special edition.' },
  { k: 'Festival coverage · Film', t: 'Tribeca: Mohamed Taher, 32B', d: "Filmmaker interview and coverage of 32B, which won Tribeca's Best Narrative Short award." },
  { k: 'Festival coverage · Film', t: '2026 Woodstock Film Festival', d: 'Festival coverage and editorial documentation.' },
  { k: 'Editorial shoot · Wrestling', t: 'M By Elegance, LEDGERA Issue 05 cover', d: 'TNA Wrestling interview and cover feature.' },
  { k: 'Brand shoot', t: 'Samples on request', d: 'Ask in your inquiry and we will share brand shoot work that fits your project.', empty: true },
]

const how = [['Inquire', 'Send the form or email us with your date and what you need.'], ['Quote', 'We confirm scope, add-ons and price in writing within 2 business days.'], ['Book', 'A signed agreement and deposit hold your date.'], ['Deliver', 'Files arrive in a shared gallery on the turnaround above.']]

const mono: React.CSSProperties = { fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--lsmg-red)' }
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, lineHeight: 0.92 }
const field: React.CSSProperties = { background: '#0d0d0d', border: '1px solid #222', color: '#fff', fontSize: 16, padding: '13px 16px', width: '100%', outline: 'none' }
const lab: React.CSSProperties = { ...mono, display: 'block', marginBottom: 8 }
const card: React.CSSProperties = { background: '#0b0b0b', border: '1px solid #1d1d1d', borderTop: '4px solid var(--lsmg-red)', padding: 32 }

function StudiosHirePage() {
  const [status, setStatus] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as any).toString(),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="editorial-shell">
      <section className="page-hero">
        <div className="editorial-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
          <div>
            <span className="editorial-kicker">LSMG Studios / Hire us</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: 'clamp(44px, 6vw, 92px)', lineHeight: 0.9 }}>YOUR EVENT, ON THE RECORD BY MORNING.</h1>
            <p>LSMG Studios is the production arm of Last Shot Media Group, the team behind LEDGERA Magazine. We shoot event recaps and brand shoots for companies, venues, artists and labels, and hand over photos and video that are ready to post.</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 30 }}>
              <a href="#inquire" className="editorial-cta red">Start an inquiry ↗</a>
              <a href="#offers" className="editorial-cta">See what's included</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 20, marginTop: 40, borderTop: '1px solid var(--lsmg-line)', paddingTop: 22 }}>
              <div><div style={{ ...bebas, fontSize: 30 }}>2 offers</div><div style={{ color: '#999', fontSize: 14 }}>event recap and brand shoot</div></div>
              <div><div style={{ ...bebas, fontSize: 30 }}>24 hours</div><div style={{ color: '#999', fontSize: 14 }}>first social selects from an event</div></div>
              <div><div style={{ ...bebas, fontSize: 30 }}>Dallas base</div><div style={{ color: '#999', fontSize: 14 }}>also Orlando, New York, Atlanta</div></div>
            </div>
          </div>
          <figure style={{ margin: 0 }}>
            <img src="/studios/runway7-nyfw-cover.jpg" alt="LEDGERA Runway Seven NYFW special edition cover" style={{ width: '100%', maxWidth: 460, display: 'block', marginLeft: 'auto', border: '1px solid #222' }} />
            <figcaption style={{ color: '#888', fontSize: 13, marginTop: 10, maxWidth: 460, marginLeft: 'auto' }}>Our runway coverage of Runway 7 at New York Fashion Week became a 37-page LEDGERA special edition.</figcaption>
          </figure>
        </div>
      </section>

      <section className="editorial-section" id="offers">
        <div className="editorial-container">
          <span className="editorial-kicker">Offers</span>
          <h2 style={{ ...bebas, fontSize: 'clamp(44px, 6vw, 84px)', margin: '14px 0 12px' }}>TWO WAYS TO HIRE US</h2>
          <p className="editorial-copy" style={{ maxWidth: 720, marginBottom: 40 }}>Each offer is a fixed scope, so you know what you're getting before we arrive. Anything outside it is listed as an add-on and quoted before the shoot.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {offers.map((o) => (
              <article key={o.name} style={card}>
                <span style={mono}>{o.tag}</span>
                <h3 style={{ ...bebas, fontSize: 52, margin: '10px 0 8px' }}>{o.name}</h3>
                <p style={{ color: '#aaa', lineHeight: 1.7 }}>{o.for}</p>
                <div style={{ borderTop: '1px solid #222', borderBottom: '1px solid #222', padding: '14px 0', margin: '18px 0', display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ ...bebas, fontSize: 34 }}>Price on request</span>
                  <span style={{ color: '#888', fontSize: 14 }}>quoted in writing within 2 business days</span>
                </div>
                <h4 style={{ ...mono, marginBottom: 10 }}>What you get</h4>
                <ul style={{ paddingLeft: 18, color: '#ddd', lineHeight: 1.8, listStyle: 'disc' }}>{o.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, margin: '22px 0', color: '#bbb', fontSize: 14, lineHeight: 1.6 }}>
                  <div><strong style={{ display: 'block', color: '#fff', marginBottom: 4 }}>Turnaround</strong>{o.turn}</div>
                  <div><strong style={{ display: 'block', color: '#fff', marginBottom: 4 }}>Revisions</strong>{o.rev}</div>
                </div>
                <h4 style={{ ...mono, marginBottom: 10 }}>Costs extra</h4>
                <ul style={{ paddingLeft: 18, color: '#aaa', lineHeight: 1.8, listStyle: 'disc' }}>{o.extra.map((g) => <li key={g}>{g}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section" id="packages" style={{ background: '#0a0a0a' }}>
        <div className="editorial-container">
          <span className="editorial-kicker">Sample packages</span>
          <h2 style={{ ...bebas, fontSize: 'clamp(44px, 6vw, 84px)', margin: '14px 0 12px' }}>HOW A BOOKING COMES TOGETHER</h2>
          <p className="editorial-copy" style={{ maxWidth: 720, marginBottom: 40 }}>Two examples of a real booking. Your quote follows the same layout.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {pkgs.map((p) => (
              <article key={p.name} style={{ ...card, borderTop: '1px solid #1d1d1d' }}>
                <h3 style={{ ...bebas, fontSize: 38 }}>{p.name}</h3>
                <p style={{ color: '#999', margin: '6px 0 18px' }}>{p.who}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
                  {p.steps.map((s) => (
                    <li key={s[0]} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12, padding: '8px 0', borderBottom: '1px solid #1a1a1a', fontSize: 14 }}>
                      <b style={{ color: '#fff' }}>{s[0]}</b><span style={{ color: '#aaa' }}>{s[1]}</span>
                    </li>
                  ))}
                </ul>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                  <thead><tr style={{ textAlign: 'left' }}><th style={{ ...mono, padding: '8px 0' }}>Line</th><th style={{ ...mono, padding: '8px 0' }}>What it covers</th><th style={{ ...mono, padding: '8px 0', textAlign: 'right' }}>Price</th></tr></thead>
                  <tbody>
                    {p.rows.map((r) => (
                      <tr key={r[0]} style={{ borderTop: '1px solid #1a1a1a' }}><td style={{ padding: '8px 8px 8px 0', color: '#fff' }}>{r[0]}</td><td style={{ padding: '8px 8px 8px 0', color: '#aaa' }}>{r[1]}</td><td style={{ padding: '8px 0', textAlign: 'right', color: '#aaa' }}>On request</td></tr>
                    ))}
                    <tr style={{ borderTop: '1px solid #333' }}><td style={{ padding: '10px 0', fontWeight: 700 }}>Total</td><td /><td style={{ padding: '10px 0', textAlign: 'right', fontWeight: 700 }}>Quoted per project</td></tr>
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section" id="work">
        <div className="editorial-container">
          <span className="editorial-kicker">Work</span>
          <h2 style={{ ...bebas, fontSize: 'clamp(44px, 6vw, 84px)', margin: '14px 0 12px' }}>WORK FROM OUR TEAM</h2>
          <p className="editorial-copy" style={{ maxWidth: 720, marginBottom: 36 }}>Coverage our team shot and published through LEDGERA in 2026.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
            {work.map((w) => (
              <div key={w.t} style={{ border: w.empty ? '1px dashed #333' : '1px solid #1d1d1d', padding: 22, background: '#0b0b0b' }}>
                <div style={mono}>{w.k}</div>
                <strong style={{ display: 'block', margin: '10px 0 6px', fontSize: 17 }}>{w.t}</strong>
                <div style={{ color: '#999', fontSize: 14, lineHeight: 1.6 }}>{w.d}</div>
              </div>
            ))}
          </div>
          <p style={{ color: '#777', fontSize: 13, marginTop: 20 }}>Editorial coverage and press access don't imply a client, sponsorship or representation relationship.</p>
        </div>
      </section>

      <section className="editorial-section" style={{ background: '#0a0a0a' }}>
        <div className="editorial-container">
          <span className="editorial-kicker">Process</span>
          <h2 style={{ ...bebas, fontSize: 'clamp(44px, 6vw, 84px)', margin: '14px 0 30px' }}>HOW A BOOKING WORKS</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
            {how.map((h, i) => (
              <div key={h[0]} style={{ borderTop: '2px solid var(--lsmg-red)', paddingTop: 16 }}>
                <span style={mono}>{String(i + 1).padStart(2, '0')}</span>
                <strong style={{ ...bebas, display: 'block', fontSize: 34, margin: '6px 0' }}>{h[0]}</strong>
                <p style={{ color: '#aaa', lineHeight: 1.7 }}>{h[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section" id="inquire">
        <div className="editorial-container" style={{ maxWidth: 980 }}>
          <span className="editorial-kicker">Inquire</span>
          <h2 style={{ ...bebas, fontSize: 'clamp(44px, 6vw, 84px)', margin: '14px 0 12px' }}>TELL US ABOUT YOUR EVENT OR SHOOT</h2>
          <p className="editorial-copy" style={{ marginBottom: 30 }}>We reply with a written quote within two business days. You can also email <a href="mailto:info@lastshotmediagroup.com" style={{ color: '#fff' }}>info@lastshotmediagroup.com</a>.</p>
          <form name="studios-inquiry" method="POST" action="/__forms.html" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} style={{ ...card }}>
            <input type="hidden" name="form-name" value="studios-inquiry" />
            <input type="hidden" name="recipient-email" value="info@lastshotmediagroup.com" />
            <p style={{ display: 'none' }}><label>Don't fill this out: <input name="bot-field" /></label></p>
            {status === 'success' && <p role="status" style={{ ...mono, fontSize: 12, marginBottom: 20 }}>Inquiry sent. We'll reply within two business days.</p>}
            {status === 'error' && <p role="status" style={{ color: '#ff4444', fontFamily: "'DM Mono', monospace", fontSize: 12, marginBottom: 20 }}>Something went wrong. Please try again or email info@lastshotmediagroup.com.</p>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
              <div><label style={lab} htmlFor="s-name">Your name *</label><input id="s-name" name="name" required autoComplete="name" style={field} /></div>
              <div><label style={lab} htmlFor="s-co">Company or brand</label><input id="s-co" name="company" autoComplete="organization" style={field} /></div>
              <div><label style={lab} htmlFor="s-email">Email *</label><input id="s-email" name="email" type="email" required autoComplete="email" style={field} /></div>
              <div><label style={lab} htmlFor="s-phone">Phone (optional)</label><input id="s-phone" name="phone" type="tel" autoComplete="tel" style={field} /></div>
              <div><label style={lab} htmlFor="s-offer">What do you need? *</label><select id="s-offer" name="offer" required style={field}><option value="">Choose one</option><option>Event recap</option><option>Brand shoot</option><option>Both</option><option>Not sure yet</option></select></div>
              <div><label style={lab} htmlFor="s-date">Event or shoot date</label><input id="s-date" name="date" type="date" style={field} /></div>
              <div><label style={lab} htmlFor="s-city">City and venue</label><input id="s-city" name="city" style={field} /></div>
              <div><label style={lab} htmlFor="s-hours">Hours on site</label><select id="s-hours" name="hours" style={field}><option value="">Choose one</option><option>Up to 2 hours</option><option>Up to 4 hours</option><option>Up to 8 hours</option><option>Multi-day</option></select></div>
            </div>
            <fieldset style={{ border: 0, padding: 0, margin: '22px 0' }}>
              <legend style={lab}>What should we deliver?</legend>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', color: '#ddd' }}>
                {['Edited photos', 'Recap film', 'Vertical cuts for Reels and TikTok', 'Same-night social selects', 'Models from the LSMG roster'].map((d) => (
                  <label key={d} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><input type="checkbox" name="deliverables" value={d} /> {d}</label>
                ))}
              </div>
            </fieldset>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
              <div><label style={lab} htmlFor="s-budget">Budget range</label><select id="s-budget" name="budget" style={field}><option value="">Choose one</option><option>Under $1,000</option><option>$1,000 to $2,500</option><option>$2,500 to $5,000</option><option>$5,000 and up</option><option>Not sure yet</option></select></div>
              <div><label style={lab} htmlFor="s-src">How did you hear about us?</label><input id="s-src" name="source" style={field} /></div>
            </div>
            <div style={{ marginTop: 18 }}><label style={lab} htmlFor="s-notes">Anything else we should know</label><textarea id="s-notes" name="notes" style={{ ...field, minHeight: 140, resize: 'vertical' }} /></div>
            <button type="submit" className="editorial-cta red" style={{ marginTop: 24, cursor: 'pointer' }}>Send inquiry ↗</button>
          </form>
        </div>
      </section>
    </div>
  )
}
