import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import './App.css'
import profilePic from "./assets/arya.jpg"

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Projects', 'Contact']

const SKILLS = [
  { name: 'React', level: 60, category: 'Frontend' },
  { name: 'JavaScript', level: 50, category: 'Frontend' },
  { name: 'HTML', level: 80, category: 'Frontend' },
  { name: 'Node.js', level: 30, category: 'Backend' },
  { name: 'Python', level: 80, category: 'Backend' },
  { name: 'MongoDB', level: 78, category: 'Database' },
  { name: 'Express.js', level: 75, category: 'DevOps' },
  { name: 'CSS', level: 70, category: 'Creative' },
  { name: 'Java', level: 80, category: 'Creative' },
  { name: 'C', level: 50, category: 'Creative' },
]

const PROJECTS = [
  { id: 1, title: 'NeuraChat', desc: 'AI-powered real-time chat platform with sentiment analysis, smart replies, and end-to-end encryption.', tags: ['React', 'WebSocket', 'OpenAI', 'Redis'], color: '#FF6B35', icon: '🧠', year: '2024' },
  { id: 2, title: 'VaultOS', desc: 'Decentralized file storage system with blockchain-based access control and zero-knowledge proofs.', tags: ['Solidity', 'IPFS', 'Web3.js', 'Node'], color: '#00D4AA', icon: '🔐', year: '2024' },
  { id: 3, title: 'PixelForge', desc: 'Collaborative design tool inspired by Figma — built from scratch with real-time sync and vector rendering.', tags: ['Canvas API', 'CRDT', 'WebRTC', 'Rust'], color: '#A855F7', icon: '🎨', year: '2023' },
  { id: 4, title: 'TradeAtlas', desc: 'Global commodities trading dashboard with live charts, ML price prediction, and geospatial heatmaps.', tags: ['D3.js', 'Python', 'TensorFlow', 'FastAPI'], color: '#F59E0B', icon: '📈', year: '2023' },
]

const STATS = [
  { label: 'Major Projects ', value: '10+' },
  { label: 'Years Experience', value: 'No' },
  { label: 'Cups of Coffee', value: '∞' },
]

export default function App() {
  const [active, setActive] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [cursorHover, setCursorHover] = useState(false)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, -120])

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <div className="app" onMouseEnter={() => setCursorHover(false)}>
      <motion.div className="cursor" animate={
        {
    x: cursor.x,
    y: cursor.y,
    scale: cursorHover ? 1.2 : 1
  }}
  transition={{
    type: 'spring',
    stiffness: 200,
    damping: 20
  }} />

      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <div className="nav-logo" onClick={() => scrollTo('Home')}>
          <span className="logo-bracket">&lt;</span><span className="logo-text">Arya</span><span className="logo-bracket">/&gt;</span>
        </div>
        <ul className="nav-links">
          {NAV_ITEMS.map((item, i) => (
            <motion.li key={item} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.3 }}>
              <button className={`nav-btn ${active === item ? 'nav-active' : ''}`} onClick={() => scrollTo(item)} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
                {item}
                {active === item && <motion.span className="nav-indicator" layoutId="indicator" />}
              </button>
            </motion.li>
          ))}
        </ul>
        <button className="hire-btn" onClick={() => scrollTo('Contact')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>Contact With Me</button>
        <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
            {NAV_ITEMS.map(item => <button key={item} className="mobile-link" onClick={() => scrollTo(item)}>{item}</button>)}
          </motion.div>
        )}
      </AnimatePresence>

      <section id="home" className="hero">
        <div className="hero-bg">
  {[...Array(100)].map((_, i) => (
    <motion.div
      key={i}
      className="hero-orb"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        x: [
          0,
          Math.random() * 100 - 50,
          Math.random() * -100 + 50,
          0,
        ],
        y: [
          0,
          Math.random() * 100 - 50,
          Math.random() * -100 + 50,
          0,
        ],
        opacity: [0.2, 0.8, 0.4, 0.2],
        scale: [1, 1.5, 0.8, 1],
      }}
      transition={{
        duration: 5 + Math.random() * 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 5,
      }}
    />
  ))}
</div>
        <motion.div className="hero-content" style={{ y: heroY }}>
          <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <span className="badge-dot" /> Available for Work
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            Hi, I'm <span className="name-highlight">Arya</span><br />
            <span className="hero-role">Full-Stack Developer</span>
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
            As a CSE-AIML student, I combine software engineering with artificial intelligence to create digital experiences that are innovative, scalable, and user-focused. Whether it’s crafting responsive web apps, exploring machine learning, or building full-stack solutions — I love transforming complex problems into elegant technology
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <button className="btn-primary" onClick={() => scrollTo('Projects')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>View My Work <span>→</span></button>
            <button className="btn-ghost" onClick={() => scrollTo('Contact')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>Let's Talk</button>
          </motion.div>
          <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
            {STATS.map((s, i) => (
              <div className="stat-item" key={i}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1 }}>
          <div className="avatar-ring">
            <div className="avatar-inner"><div className="avatar-emoji"><img src={profilePic} alt="Arya" className="profile-img"/></div></div>
          </div>
          <motion.div className="floating-card card-1" animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity }}><span>⚡</span> React Expert</motion.div>
          <motion.div className="floating-card card-2" animate={{ y: [0, 12, 0] }} transition={{ duration: 3.5, repeat: Infinity }}><span>🚀</span> 10+Projects</motion.div>
          <motion.div className="floating-card card-3" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><span>🌍</span>  Fast Learner</motion.div>
        </motion.div>
        <div className="scroll-hint">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>↓ Scroll</motion.div>
        </div>
      </section>

      <section id="about" className="about">
        <motion.div className="section-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">Who I Am</span>
          <h2>About <span className="accent">Me</span></h2>
        </motion.div>
        <div className="about-grid">
          <motion.div className="about-text" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p>Hi, I'm <b>Arya Samanta</b>— a <b>CSE-AIML</b> undergraduate at <strong>Haldia Institute of Technology</strong> passionate about Web Development, Artificial Intelligence, Machine Learning, and Software Development.</p>
            <p>I work with technologies like Python, Java, JavaScript, React, SQL, and the MERN Stack. I enjoy building practical projects, learning modern technologies, and solving real-world problems through code.</p>
            <p>Currently, I am focused on improving my full-stack development and AI/ML skills while exploring opportunities to collaborate, innovate, and grow as a Software Engineer.</p>
            <div className="about-tags">
              {['Full Stack Developer', 'Systems Thinker', 'UI Obsessed', 'Fast Learner'].map(t => (
                <span key={t} className="about-tag">{t}</span>
              ))}
            </div>
            <a href="#" className="resume-link">Download Résumé →</a>
          </motion.div>
          <motion.div className="about-img-wrap" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="about-img-card">
              <div className="about-code-block">
                <pre>{`const arya = {
  role: "Full-Stack Dev",
  location: "🌏 Bankura, West Bengal",
  stack: ["MongoDB", "Express", "React", "Node"],
  coffee: "☕ × ∞",
  status: "Open to work",
  superpower: "Turning ideas
    → products"
}`}</pre>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="skills">
        <motion.div className="section-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-tag">What I Know</span>
          <h2>My <span className="accent">Skills</span></h2>
        </motion.div>
        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <motion.div key={skill.name} className="skill-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ scale: 1.03, y: -4 }}>
              <div className="skill-top">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-category">{skill.category}</span>
              </div>
              <div className="skill-bar-bg">
                <motion.div className="skill-bar-fill" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.08, ease: 'easeOut' }} />
              </div>
              <span className="skill-pct">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="projects">
        <motion.div className="section-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-tag">What I've Built</span>
          <h2>Featured <span className="accent">Projects</span></h2>
        </motion.div>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <motion.div key={p.id} className="project-card" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }} whileHover={{ y: -8 }} style={{ '--card-color': p.color }}>
              <div className="project-top">
                <div className="project-icon">{p.icon}</div>
                <span className="project-year">{p.year}</span>
              </div>
              <div className="project-color-bar" />
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
              </div>
              <div className="project-actions">
                <button className="proj-btn" onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>Live Demo ↗</button>
                <button className="proj-btn-ghost" onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>GitHub →</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <motion.div className="section-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-tag">Let's Connect</span>
          <h2>Get In <span className="accent">Touch</span></h2>
        </motion.div>
        <div className="contact-grid">
          <motion.div className="contact-info" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p>Have a project in mind or just want to chat? I'm always open to new opportunities, collaborations, or a friendly conversation about tech.</p>
            <div className="contact-links">
              <a href="mailto:alex@dev.com" className="contact-link">📧 aryasamanta456@email.com</a>
              <a href="https://www.linkedin.com/in/arya-samanta-3052b9259?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="contact-link">💼 LinkedIn</a>
              <a href="https://share.google/7Viq1LIUinJPOibcQ" className="contact-link">🐙 GitHub</a>
              <a href="https://www.instagram.com/x.arya.exe?igsh=MTE4NDE0ejRncnR6cA==" className="contact-link">🐦 Instagram</a>
            </div>
          </motion.div>
          <motion.form className="contact-form" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={e => { e.preventDefault(); alert('Message sent! 🎉') }}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your name" className="form-input" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="your@email.com" className="form-input" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="What's this about?" className="form-input" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea className="form-input form-textarea" placeholder="Tell me about your project..." rows={5} required />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>Send Message 🚀</button>
          </motion.form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="nav-logo" style={{ fontSize: '1.2rem' }}>
            <span className="logo-bracket">&lt;</span><span className="logo-text">Arya</span><span className="logo-bracket">/&gt;</span>
          </div>
          <p>Designed & Built by <b>Arya Samanta</b>@2026</p>
          <div className="footer-links">
            {['GitHub'].map(s => <a key={s} href="https://share.google/7Viq1LIUinJPOibcQ">{s}</a>)}
            {['LinkedIn'].map(s => <a key={s} href="https://www.linkedin.com/in/arya-samanta-3052b9259?utm_source=share_via&utm_content=profile&utm_medium=member_android">{s}</a>)}
            {['Instagram'].map(s => <a key={s} href="https://www.instagram.com/x.arya.exe?igsh=MTE4NDE0ejRncnR6cA==">{s}</a>)}
          </div>
        </div>
      </footer>
    </div>
  )
}
