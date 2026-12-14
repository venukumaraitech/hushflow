import { motion } from 'framer-motion'

const up = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

const FEATURES = [
  [
    "Hold to talk",
    "Hold your talk key, speak, let go. The text pastes wherever your cursor is blinking, in any app."
  ],
  [
    "Hands-free",
    "For long dictation, double-tap the talk key to lock recording on. Tap once more to stop."
  ],
  [
    "Auto clean-up",
    "Removes ums and false starts, and adds punctuation and capital letters."
  ],
  [
    "Backtrack",
    "Change your mind mid-sentence (“Friday, no wait, Monday”) and only the correction is kept."
  ],
  [
    "Smart lists",
    "Say numbers or “first, second” and get a properly numbered list."
  ],
  [
    "Voice commands",
    "Say “new line” or “new paragraph” for breaks. End with “press enter” to send right after pasting."
  ],
  [
    "Command Mode",
    "Select text in any app, hold your key and say “Hey HushFlow” plus an instruction to rewrite it. With nothing selected, it writes new text."
  ],
  [
    "Styles",
    "Choose how it writes: Clean, Email, Chat, AI prompt, Notes, Raw, or your own Custom style."
  ],
  [
    "Dictionary",
    "Teach it names, brands and jargon so they are always spelled your way."
  ],
  [
    "Snippets",
    "Say a short phrase and paste the full text, like a booking link or an intro."
  ],
  [
    "Any language",
    "Pick a language or use Auto-detect, and HushFlow follows what you speak."
  ],
  [
    "Pick your mic",
    "Choose which microphone it listens to, like a headset or a desk mic."
  ],
  [
    "Usage bar",
    "See how much of your free Groq audio you used this hour and today, and when it frees up."
  ],
  [
    "History & stats",
    "Search everything you dictated and see words this week, speaking speed and time saved."
  ],
  [
    "Offline engine",
    "Switch to local Whisper (whisper.cpp) and nothing ever leaves your PC."
  ],
  [
    "Paste your way",
    "Auto-paste into the active app, or just copy. Optional notification when text lands."
  ]
]

export function AllFeatures() {
  return (
    <section className="allf">
      <motion.div {...up} className="center">
        <p className="eyebrow">Everything included</p>
        <h2>16 features. <em>No paywall.</em></h2>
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
        <div><b>16</b><span>features, all free</span></div>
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
