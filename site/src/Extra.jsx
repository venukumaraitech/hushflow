import { motion } from 'framer-motion'

const up = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

const FEATURES = [
  ['Push-to-talk anywhere', 'Hold Ctrl + Alt in any Windows app (browser, Office, Slack, VS Code) and the text appears at your cursor.'],
  ['Auto-paste', 'Finished text is pasted for you. Turn it off to just copy it to the clipboard.'],
  ['Writing modes', 'Clean, verbatim, formal, casual or bullet points: choose how your words come out.'],
  ['Custom style', 'Describe your voice once (“short sentences, no fluff”) and every dictation follows it.'],
  ['Personal dictionary', 'Fixes names, brands and jargon automatically: “n eight n” becomes n8n.'],
  ['Voice snippets', 'Say a trigger phrase to paste a saved block of text, like links, signatures or replies.'],
  ['Command mode', 'Select text and say an instruction to rewrite, shorten, translate or reformat it.'],
  ['Hands-free wake word', 'Say “HushFlow” and keep talking without holding any keys.'],
  ['Local Whisper engine', 'Run whisper.cpp on your own PC for fully offline dictation.'],
  ['100+ languages', 'Dictate in English, Hindi, Telugu, Spanish, French and more.'],
  ['History & stats', 'Search everything you have dictated and see words written, time saved and speaking speed.'],
  ['Usage meter', 'See how much of your free Groq quota you have used this hour and today.'],
  ['Custom hotkey & mic', 'Choose any key combination and any microphone.'],
  ['Tray app', 'Lives quietly in your system tray, ready whenever you are.'],
]

export function AllFeatures() {
  return (
    <section className="allf">
      <motion.div {...up} className="center">
        <p className="eyebrow">Everything included</p>
        <h2>Every feature. <em>No paywall.</em></h2>
      </motion.div>
      <div className="flist">
        {FEATURES.map(([t, d]) => (
          <motion.div key={t} className="fi" {...up}>
            <span className="tick">✓</span>
            <div><b>{t}</b><p>{d}</p></div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const ROWS = [
  ['Price', 'Free', 'Free plan, or ₹320/month for Pro'],
  ['Free dictation', 'Up to 8 hours of audio a day*', 'Limited words per week'],
  ['Account required', 'No', 'Yes'],
  ['Where your audio goes', 'Your PC → Groq, with your own key', 'Wispr’s cloud'],
  ['Fully offline option', 'Yes (local Whisper)', 'No'],
  ['Dictionary, snippets, commands', 'Included', 'Included'],
]

export function Compare() {
  return (
    <section className="compare" id="compare">
      <motion.div {...up} className="center">
        <p className="eyebrow">HushFlow vs Wispr Flow</p>
        <h2>Hours of dictation, <em>not a word quota.</em></h2>
        <p className="lead">At a normal speaking pace, 8 hours of audio is over 70,000 words. Every day, for free.</p>
      </motion.div>
      <motion.div className="hours" {...up}>
        <div><b>8 hrs</b><span>free audio per day</span></div>
        <div><b>100+</b><span>languages</span></div>
        <div><b>70k+</b><span>words a day</span></div>
        <div><b>₹0</b><span>per month</span></div>
      </motion.div>
      <motion.div className="ctable-wrap" {...up}>
        <table className="ctable">
          <thead><tr><th></th><th className="us">HushFlow</th><th>Wispr Flow</th></tr></thead>
          <tbody>
            {ROWS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td className="us">{b}</td><td>{c}</td></tr>)}
          </tbody>
        </table>
      </motion.div>
      <p className="foot-note">*Based on Groq’s free tier (7,200 audio seconds per hour, 28,800 per day), which Groq may change. Wispr Flow details from wisprflow.ai/pricing, December 2026.</p>
    </section>
  )
}

export function Credit() {
  return (
    <section className="credit">
      <motion.div {...up} className="credit-in">
        <img src="https://github.com/venukumaraitech.png?size=160" alt="" loading="lazy" width="80" height="80" />
        <div>
          <p className="eyebrow">Made by</p>
          <h3>Venu Kumar</h3>
          <p>An independent developer who built HushFlow to make fast, private dictation free for everyone on Windows.</p>
          <a href="https://github.com/venukumaraitech" target="_blank" rel="noreferrer">github.com/venukumaraitech →</a>
        </div>
      </motion.div>
    </section>
  )
}
