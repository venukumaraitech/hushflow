import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { AllFeatures, Compare, Credit } from './Extra.jsx'

const DL = 'https://github.com/venukumaraitech/hushflow/releases/latest/download/HushFlow-Setup.exe'
const BASE = import.meta.env.BASE_URL

const up = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

const WinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M3 5.5 10 4.5v7H3zM11 4.4 21 3v8.5H11zM3 12.5h7v7l-7-1zM11 12.5h10V21l-10-1.4z" />
  </svg>
)

function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 10)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <div className="announce">
        HushFlow 1.2 is here: a cleaner app and automatic updates. <a href={DL}>Download free →</a>
      </div>
      <header className={'nav' + (solid ? ' solid' : '')}>
        <div className="nav-in">
          <a href="#" className="logo">
            <img src={BASE + 'logo.png'} alt="" /> HushFlow
          </a>
          <nav className="links">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#privacy">Privacy</a>
            <a href="#compare">Compare</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn dark sm" href={DL}>
            <WinIcon /> Get HushFlow for Windows
          </a>
        </div>
      </header>
    </>
  )
}

const RAW =
  "so um I was talking to Priya earlier and uh I think she's gonna handle the the first part of the project but I'm not totally sure, also tell the team the timeline should be ready by friday no wait monday because legal still hasn't signed off"
const CLEAN = [
  'I was talking to Priya earlier — I think she’s going to handle the first part of the project, but I’m not totally sure.',
  'Also, please let the team know the timeline will be ready by Monday, since legal hasn’t signed off yet.',
]

function Demo() {
  const [phase, setPhase] = useState(0) // 0 speaking, 1 polishing, 2 done
  const [n, setN] = useState(0)
  useEffect(() => {
    let t
    if (phase === 0) {
      if (n < RAW.length) t = setTimeout(() => setN(n + 2), 22)
      else t = setTimeout(() => setPhase(1), 600)
    } else if (phase === 1) t = setTimeout(() => setPhase(2), 900)
    else t = setTimeout(() => { setN(0); setPhase(0) }, 5200)
    return () => clearTimeout(t)
  }, [phase, n])

  return (
    <motion.div className="demo" {...up}>
      <div className="demo-bar">
        <span /><span /><span />
        <em>Message — Slack</em>
      </div>
      <div className="demo-body">
        <AnimatePresence mode="wait">
          {phase < 2 ? (
            <motion.p key="raw" className="raw" exit={{ opacity: 0, filter: 'blur(6px)' }} transition={{ duration: 0.4 }}>
              {RAW.slice(0, n)}
              <i className="caret" />
            </motion.p>
          ) : (
            <motion.div key="clean" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              {CLEAN.map((l) => <p key={l} className="clean">{l}</p>)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="pillbar">
        <kbd>Ctrl</kbd><kbd>Alt</kbd>
        <div className={'wave' + (phase === 0 ? ' on' : '')}>
          {Array.from({ length: 16 }).map((_, i) => <i key={i} style={{ animationDelay: i * 0.06 + 's' }} />)}
        </div>
        <span>{['Listening…', 'Polishing…', 'Pasted'][phase]}</span>
      </div>
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <motion.p className="eyebrow" {...up}>HushFlow dictation</motion.p>
      <motion.h1 {...up} transition={{ ...up.transition, delay: 0.05 }}>
        Don’t type,<br /><em>just speak.</em>
      </motion.h1>
      <motion.p className="sub" {...up} transition={{ ...up.transition, delay: 0.1 }}>
        The voice-to-text app that turns your rambling into clear, polished writing — in every app on your PC.
      </motion.p>
      <motion.div {...up} transition={{ ...up.transition, delay: 0.15 }}>
        <a className="btn dark lg" href={DL}><WinIcon /> Download for Windows</a>
        <p className="fine">Free · Windows 10 &amp; 11 · No account needed</p>
      </motion.div>
      <Demo />
    </section>
  )
}

const APPS = ['Gmail', 'Slack', 'Notion', 'VS Code', 'Cursor', 'ChatGPT', 'Word', 'WhatsApp', 'Teams', 'Linear', 'Figma', 'Outlook']

function Marquee() {
  return (
    <section className="marquee-wrap">
      <p className="eyebrow center">Works in every app you write in</p>
      <div className="marquee">
        <div className="track">
          {[...APPS, ...APPS].map((a, i) => <span key={i}>{a}</span>)}
        </div>
      </div>
    </section>
  )
}

function Speed() {
  return (
    <section className="speed">
      <motion.div {...up} className="speed-head">
        <h2>4× faster <em>than typing.</em></h2>
        <p>Most people speak around 150 words a minute and type around 40. HushFlow lets you write at the speed you think — emails, docs, prompts and code comments.</p>
      </motion.div>
      <div className="race">
        {[['Keyboard', 45, 'kb'], ['HushFlow', 180, 'hf']].map(([l, w, c]) => (
          <motion.div key={l} className="lane" {...up}>
            <div className="lane-top"><b>{l}</b><span>{w} wpm</span></div>
            <div className="lane-track">
              <motion.div className={'lane-fill ' + c} initial={{ width: 0 }} whileInView={{ width: (w / 180) * 100 + '%' }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeOut' }} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function How() {
  const steps = [
    ['Hold', 'Press and hold Ctrl + Alt in any app. A small flow bar appears so you know it’s listening.'],
    ['Speak', 'Talk like you would to a friend. Pause, say “um”, change your mind halfway — it’s fine.'],
    ['Release', 'Let go. Clean, punctuated text is pasted right where your cursor was.'],
  ]
  return (
    <section id="how" className="how">
      <motion.h2 {...up} className="center">Three keys to <em>flow.</em></motion.h2>
      <div className="steps">
        {steps.map(([t, d], i) => (
          <motion.div className="step" key={t} {...up} transition={{ ...up.transition, delay: i * 0.08 }}>
            <span className="step-n">0{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Features() {
  const f = [
    ['AI auto-edits', 'Filler words, repeats and false starts disappear. Lists become lists. Your voice stays yours.', 'big'],
    ['Personal dictionary', 'Teach it names, brands and jargon once — it spells them right forever.'],
    ['Snippets', 'Say “my booking link” and paste the full text. Your shortcuts, spoken.'],
    ['Command Mode', 'Select text, hold your key and say “Hey HushFlow, make this friendlier”. It’s rewritten in place.'],
    ['Backtrack & smart lists', 'Say “no wait” and only the correction stays. Say “first, second” and get a numbered list.'],
    ['Hands-free', 'Double-tap the talk key to lock recording on, then dictate long emails while you walk around the room.', 'big'],
  ]
  return (
    <section id="features" className="features">
      <motion.div {...up} className="center">
        <p className="eyebrow">Features</p>
        <h2>Writes the way <em>you meant it.</em></h2>
      </motion.div>
      <div className="grid">
        {f.map(([t, d, big], i) => (
          <motion.div key={t} className={'card' + (big ? ' big' : '')} {...up} transition={{ ...up.transition, delay: (i % 3) * 0.06 }}>
            <h3>{t}</h3>
            <p>{d}</p>
            {t === 'AI auto-edits' && (
              <div className="ba">
                <div><small>You said</small>“so um we should ship friday no wait thursday and uh loop in sarah”</div>
                <div className="after"><small>HushFlow wrote</small>We should ship Thursday and loop in Sarah.</div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section id="privacy" className="privacy">
      <motion.div {...up} className="priv-in">
        <div>
          <p className="eyebrow light">Private by design</p>
          <h2>Your words never <em>touch our servers.</em></h2>
          <p>Because we don’t have any. HushFlow runs on your PC. Your history, dictionary and settings live in a folder you own.</p>
        </div>
        <ul>
          <li><b>No account.</b> Install it and start talking.</li>
          <li><b>Your own key.</b> Audio goes straight from your PC to Groq using your free API key.</li>
          <li><b>Fully offline mode.</b> Switch to local Whisper and nothing leaves your machine.</li>
          <li><b>Nothing kept.</b> Recordings are deleted as soon as they’re transcribed.</li>
        </ul>
      </motion.div>
    </section>
  )
}

function FAQ() {
  const q = [
    ['Is HushFlow free?', 'Yes. The app is free. Cloud transcription uses your own Groq API key, and Groq’s free tier covers hours of dictation a day.'],
    ['How do I get a Groq API key?', 'Sign in at console.groq.com, open API Keys and create one. HushFlow walks you through it on first launch — about 30 seconds.'],
    ['Does it work in every app?', 'If you can type there, HushFlow can write there: browsers, Office, Slack, code editors, chat apps and more.'],
    ['Where is my data stored?', 'Only on your PC. There are no HushFlow accounts or servers.'],
    ['Can I change the shortcut?', 'Yes — pick any key combination in Settings.'],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="faq">
      <motion.h2 {...up} className="center">Questions, <em>answered.</em></motion.h2>
      <div className="faq-list">
        {q.map(([t, a], i) => (
          <div key={t} className={'qa' + (open === i ? ' open' : '')}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>{t}<span>+</span></button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{a}</motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta">
      <motion.div {...up}>
        <h2>Start flowing <em>today.</em></h2>
        <p>Install in under a minute. Your keyboard will thank you.</p>
        <a className="btn light lg" href={DL}><WinIcon /> Download for Windows</a>
      </motion.div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Speed />
        <How />
        <Features />
        <AllFeatures />
        <Compare />
        <Privacy />
        <FAQ />
        <Credit />
        <CTA />
      </main>
      <footer>
        <div className="foot">
          <a href="#" className="logo"><img src={BASE + 'logo.png'} alt="" /> HushFlow</a>
          <div>
            <a href={BASE + 'privacy.html'}>Privacy</a>
            <a href="https://github.com/venukumaraitech/hushflow">GitHub</a>
            <span>© 2026 HushFlow · Built by <a href="https://github.com/venukumaraitech">Venu Kumar</a></span>
          </div>
        </div>
      </footer>
    </MotionConfig>
  )
}
