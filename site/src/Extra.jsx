import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BASE = import.meta.env.BASE_URL
const up = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/* ---------- small visual mocks ---------- */

function Widget() {
  return (
    <div className="mk-widget">
      <i className="bar" />
      <svg viewBox="0 0 100 24" preserveAspectRatio="none"><path d="M0 12 C12 12 14 3 24 3 S36 21 48 21 62 5 72 5 86 12 100 12" /></svg>
      <i className="bar" />
    </div>
  )
}

function MockClean() {
  return (
    <div className="mk-card">
      <div className="mk-row said"><small>You said</small>“so um we should ship on friday, no wait, thursday, and uh loop in sarah”</div>
      <div className="mk-arrow">↓</div>
      <div className="mk-row got"><small>HushFlow typed</small>We should ship on Thursday and loop in Sarah.</div>
    </div>
  )
}

function MockAnywhere() {
  return (
    <div className="mk-card mk-chat">
      <div className="mk-app"><span className="dot" />#launch-team</div>
      <div className="mk-msg"><b>Priya</b><p>Are we still on for the launch?</p></div>
      <div className="mk-input">Yes! Moving it to Thursday so legal can sign off. I’ll share the notes tonight.<i className="caret" /></div>
      <div className="mk-pill"><Widget /></div>
    </div>
  )
}

function MockCommand() {
  return (
    <div className="mk-card">
      <div className="mk-row said"><small>Selected text</small>hey can u send the file asap, need it</div>
      <div className="mk-voice">“Hey HushFlow, make this friendlier”</div>
      <div className="mk-row got"><small>Replaced with</small>Hi! Could you send the file when you get a chance? Thanks so much.</div>
    </div>
  )
}

function MockDictionary() {
  const rows = [['claude code', 'Claude Code'], ['n eight n', 'n8n'], ['my booking link', 'cal.com/venu/30min']]
  return (
    <div className="mk-card">
      <div className="mk-head"><span>When you say</span><span>HushFlow writes</span></div>
      {rows.map(([a, b]) => (
        <div className="mk-pair" key={a}><span>{a}</span><b>{b}</b></div>
      ))}
    </div>
  )
}

function MockStyles() {
  const s = [['Clean', 'Polished, your words'], ['Email', 'Professional emails'], ['Chat', 'Short and casual'], ['AI prompt', 'Clear AI instructions'], ['Notes', 'Scannable bullets'], ['Custom', 'Your own rules']]
  return (
    <div className="mk-card mk-styles">
      {s.map(([t, d], i) => (
        <div key={t} className={'mk-tile' + (i === 1 ? ' on' : '')}><b>{t}</b><span>{d}</span></div>
      ))}
    </div>
  )
}

/* ---------- showcase rows ---------- */

const ROWS = [
  { k: 'Write anywhere', t: 'Works in every app you already use', d: 'Hold Ctrl + Alt in Gmail, Slack, Word, ChatGPT or your code editor. Speak, let go, and your words appear right where you were typing.', m: <MockAnywhere /> },
  { k: 'Auto clean-up', t: 'Talk messy. Get it clean.', d: 'Ums, repeats and “no wait” moments disappear. Punctuation and capitals are added for you, so it reads like you typed it carefully.', m: <MockClean /> },
  { k: 'Command Mode', t: 'Fix any text by asking', d: 'Highlight text, hold your key and say what you want: friendlier, shorter, more formal. HushFlow rewrites it on the spot.', m: <MockCommand /> },
  { k: 'Writing styles', t: 'Sounds right for every situation', d: 'One tap switches between a polished email, a quick chat reply, neat notes or clear AI instructions.', m: <MockStyles /> },
  { k: 'Your words', t: 'Learns your names and shortcuts', d: 'Teach it the names and terms you use once, and it spells them right forever. Save phrases you say often and paste them with a few words.', m: <MockDictionary /> },
]

export function Showcase() {
  return (
    <section id="features" className="showcase">
      <motion.div {...up} className="center">
        <p className="eyebrow">Features</p>
        <h2>Everything you say, <em>written well.</em></h2>
      </motion.div>
      {ROWS.map((r, i) => (
        <div key={r.k} className={'sc-row' + (i % 2 ? ' flip' : '')}>
          <motion.div className="sc-text" {...up}>
            <p className="eyebrow">{r.k}</p>
            <h3>{r.t}</h3>
            <p>{r.d}</p>
          </motion.div>
          <motion.div className="sc-visual" {...up} transition={{ ...up.transition, delay: 0.08 }}>{r.m}</motion.div>
        </div>
      ))}
    </section>
  )
}

/* ---------- app tour with real screenshots ---------- */

const SHOTS = [
  ['home', 'Home', 'Your dictation hub: start talking, pick a style, see your stats.'],
  ['style', 'Style', 'Choose how HushFlow writes for you.'],
  ['dict', 'Dictionary', 'Names and terms, always spelled your way.'],
  ['settings', 'Settings', 'Simple settings that look and feel like Windows.'],
]

export function AppTour() {
  const [i, setI] = useState(0)
  return (
    <section className="tour" id="tour">
      <motion.div {...up} className="center">
        <p className="eyebrow">Meet the app</p>
        <h2>Simple, calm, <em>and out of your way.</em></h2>
      </motion.div>
      <div className="tour-tabs" role="tablist">
        {SHOTS.map(([k, l], j) => (
          <button key={k} role="tab" aria-selected={i === j} className={i === j ? 'on' : ''} onClick={() => setI(j)}>{l}</button>
        ))}
      </div>
      <p className="tour-cap">{SHOTS[i][2]}</p>
      <motion.div className="tour-frame" {...up}>
        <div className="tour-bar"><span /><span /><span /><em>HushFlow</em></div>
        <AnimatePresence mode="wait">
          <motion.img key={SHOTS[i][0]} src={BASE + 'shots/' + SHOTS[i][0] + '.webp'} alt={'HushFlow ' + SHOTS[i][1] + ' screen'}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} width="1400" height="837" />
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ---------- everything, grouped, plain words ---------- */

const GROUPS = [
  ['Speak', [
    ['Hold to talk', 'Hold your keys, speak, let go. Done.'],
    ['Hands-free', 'Double-tap to keep recording for long messages.'],
    ['Any language', 'Speak in your language, or let it detect it.'],
    ['Pick your mic', 'Use your headset, laptop or desk mic.'],
    ['Voice shortcuts', 'Say “new line”, “new paragraph” or “press enter”.'],
  ]],
  ['Polish', [
    ['Auto clean-up', 'No ums, proper punctuation, clean sentences.'],
    ['Change your mind', 'Say “no wait” and only the correction stays.'],
    ['Smart lists', 'Say “first, second” and get a neat list.'],
    ['Writing styles', 'Email, chat, notes, AI prompts or your own.'],
    ['Command Mode', 'Highlight text and ask for a rewrite.'],
  ]],
  ['Control', [
    ['Your dictionary', 'Names and terms, always spelled right.'],
    ['Snippets', 'Say a few words, paste a whole paragraph.'],
    ['History', 'Find and copy anything you said before.'],
    ['Usage meter', 'See how much free time you have left today.'],
    ['Works offline too', 'Switch to offline mode and nothing leaves your PC.'],
    ['Auto updates', 'Always on the latest version, automatically.'],
  ]],
]

export function Everything() {
  return (
    <section className="allf">
      <motion.div {...up} className="center">
        <p className="eyebrow">Everything included</p>
        <h2>16 features. <em>All free.</em></h2>
      </motion.div>
      <div className="groups">
        {GROUPS.map(([g, items]) => (
          <motion.div key={g} className="group" {...up}>
            <h3>{g}</h3>
            {items.map(([t, d]) => (
              <div key={t} className="gi"><span className="tick">✓</span><div><b>{t}</b><p>{d}</p></div></div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- compare, plain words ---------- */

const CROWS = [
  ['Price', 'Free', 'Free plan, or ₹320 a month for Pro'],
  ['How much you can dictate free', 'Up to 8 hours a day*', 'A limited number of words a week'],
  ['Account needed', 'No', 'Yes'],
  ['Where your voice goes', 'Straight from your PC to the transcription service, never to us', 'Wispr’s servers'],
  ['Works fully offline', 'Yes', 'No'],
]

export function Compare() {
  return (
    <section className="compare" id="compare">
      <motion.div {...up} className="center">
        <p className="eyebrow">HushFlow vs Wispr Flow</p>
        <h2>Hours of dictation, <em>not a word limit.</em></h2>
        <p className="lead">8 hours of talking is more than 70,000 words. Every day, for free.</p>
      </motion.div>
      <motion.div className="hours" {...up}>
        <div><b>8 hrs</b><span>free every day</span></div>
        <div><b>4×</b><span>faster than typing</span></div>
        <div><b>70k+</b><span>words a day</span></div>
        <div><b>₹0</b><span>per month</span></div>
      </motion.div>
      <motion.div className="ctable-wrap" {...up}>
        <table className="ctable">
          <thead><tr><th></th><th className="us">HushFlow</th><th>Wispr Flow</th></tr></thead>
          <tbody>{CROWS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td className="us">{b}</td><td>{c}</td></tr>)}</tbody>
        </table>
      </motion.div>
      <p className="foot-note">*Using a free Groq key, which takes about a minute to set up. Groq sets these limits and may change them. Wispr Flow details from wisprflow.ai/pricing, December 2026.</p>
    </section>
  )
}

/* ---------- creator ---------- */

export function Credit() {
  return (
    <section className="credit">
      <motion.div {...up} className="credit-in">
        <img src="https://github.com/venukumaraitech.png?size=160" alt="Venu Kumar Mutyala" loading="lazy" width="88" height="88" />
        <div>
          <p className="eyebrow">Created by</p>
          <h3>Venu Kumar Mutyala</h3>
          <p>I built HushFlow so anyone on Windows can write at the speed they talk, for free and in private.</p>
          <div className="socials">
            <a href="https://www.instagram.com/itsvenukumar" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
              @itsvenukumar
            </a>
            <a href="https://www.linkedin.com/in/venukumarmd" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 2.9V21H9z" /></svg>
              venukumarmd
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
