export const SECTIONS = [
  {
    id: 'about',
    label: 'About',
    color: '#4a9eff',
    colorHex: 0x4a9eff,
    r: 1.8,
    dist: 14,
    spd: 0.006,
    ang: 0.5,
    incl: 0.08,
    content: (
      <>
        <div className="ptag">01 — About Me</div>
        <h2 className="ptitle">Who I Am</h2>
        <div className="card">
          <p style={{ fontSize: '.88rem', lineHeight: 1.75, color: 'var(--text-muted)' }}>
            Dedicated <strong style={{ color: 'var(--gold)' }}>Senior Full Stack Developer</strong> with 5+ years of experience
            specialising in Front End, Mobile Applications, and Backend Development using React, React Native, and Node.js.
          </p>
          <br />
          <p style={{ fontSize: '.88rem', lineHeight: 1.75, color: 'var(--text-muted)' }}>
            Hands-on experience with microservices architecture and containerisation using Docker. Proficient in MongoDB,
            CouchDB, MySQL, Redux and more.
          </p>
          <br />
          <p style={{ fontSize: '.88rem', lineHeight: 1.75, color: 'var(--text-muted)' }}>
            Adept at delivering high-quality web and mobile applications while collaborating with cross-functional teams.
          </p>
        </div>
        <div className="stat-row">
          <div className="stat"><div className="stat-n">5+</div><div className="stat-l">Years Exp.</div></div>
          <div className="stat"><div className="stat-n">10+</div><div className="stat-l">Projects</div></div>
          <div className="stat"><div className="stat-n">2</div><div className="stat-l">Companies</div></div>
        </div>
      </>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    color: '#ff6b35',
    colorHex: 0xff6b35,
    r: 2.2,
    dist: 26,
    spd: 0.004,
    ang: 1.8,
    incl: -0.1,
    content: (
      <>
        <div className="ptag">02 — Experience</div>
        <h2 className="ptitle">Work History</h2>
        <div className="card">
          <div className="c-co">Parkway Labs (Pvt) Ltd.</div>
          <div className="c-ti">Senior Full Stack Developer</div>
          <div className="c-dt">Jul 2021 — Current</div>
          <ul className="bullets">
            <li>Lead developer for Mobile apps, Web apps, Animation UIs, WebSockets, and backend microservices</li>
            <li>Utilised Docker for containerisation ensuring seamless deployment and scalability</li>
            <li>Built with React, React Native, Node.js, Python, MongoDB, CouchDB, MySQL, Redux, RTK Queries and FastAPI</li>
            <li>Employed Ant Design, Material UI, Tailwind CSS and Framer Motion for UI/UX</li>
            <li>Code reviews and technical guidance to junior developers</li>
          </ul>
        </div>
        <div className="card">
          <div className="c-co">Torenshal Digital (Pvt) Ltd.</div>
          <div className="c-ti">Trainee Software Engineer</div>
          <div className="c-dt">Aug 2020 — Jul 2021</div>
          <ul className="bullets">
            <li>Focused on React, Node.js, Material UI, and Redux</li>
            <li>Developed web applications for various client requirements</li>
            <li>Gained expertise in frontend/backend development, UI design, and state management</li>
          </ul>
        </div>
        <div className="ptag" style={{ marginTop: '1.2rem' }}>Projects @ Torenshal Digital &amp; Freelance</div>
        {[
          { name: 'Online Tutoring Platform', role: 'Full Stack Developer · Torenshal Digital', desc: 'Platform enabling teachers to conduct live classes, upload videos, and sell subscriptions.', tags: ['Node.js', 'React', 'Firebase', 'WebSocket', 'GetStream'] },
          { name: 'Car Sale Management System', role: 'Full Stack Developer · Torenshal Digital', desc: 'Comprehensive management system for car dealerships with report generation and vehicle listings.', tags: ['React', 'Firebase', 'Material UI'] },
          { name: 'E-commerce — Apparel Industry', role: 'Full Stack Developer · Torenshal Digital', desc: 'E-commerce platform with product listing, purchasing, and secure payment processing.', tags: ['Node.js', 'React', 'Payment Gateway'] },
          { name: 'Event Seat Booking App', role: 'Full Stack Developer · Freelance', desc: 'Mobile and web app for booking event seats with personalised suggestions and wishlist features.' },
        ].map(p => (
          <div className="card" key={p.name}>
            <div className="pname">{p.name}</div>
            <div className="prole">{p.role}</div>
            <div className="pdesc">{p.desc}</div>
            {p.tags && <div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>}
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    color: '#44cc88',
    colorHex: 0x44cc88,
    r: 2.4,
    dist: 38,
    spd: 0.003,
    ang: 3.2,
    incl: 0.12,
    moons: 2,
    content: (
      <>
        <div className="ptag">03 — Projects</div>
        <h2 className="ptitle">Featured Work</h2>
        {[
          { name: 'Vegofy — Vegan Product Finder', role: 'Full Stack Developer · Parkway Labs', desc: 'App helping users find vegan products by scanning barcodes and analysing ingredients with ChatGPT AI.', tags: ['React Native', 'React', 'Node.js', 'Docker', 'Firebase', 'ChatGPT AI'] },
          { name: 'Task Buddy', role: 'Full Stack Developer · Parkway Labs', desc: 'Task management app for quick job assignments with monitoring, scheduling, and chat for field workers.', tags: ['React Native', 'React', 'Node.js', 'Redux'] },
          { name: 'Tellit — Communication App', role: 'Mobile App Developer · Parkway Labs', desc: 'Communication app similar to Skype enabling voice and video calls along with chat.', tags: ['React Native', 'Redux', 'Context API'] },
          { name: 'Finasia — Finance Manager', role: 'Mobile App Developer · Parkway Labs', desc: 'Finance management app for tracking accounts and handling transactions like a banking app.', tags: ['React Native', 'Redux', 'Context API'] },
          { name: 'Binance Plugin / Auto-Trading Bot', role: 'Full Stack Developer · Parkway Labs', desc: 'Plugin/bot enhancing Binance trading with auto-trading, performance analysis, and trade optimisation.', tags: ['React', 'Node.js', 'Python', 'MongoDB', 'MySQL', 'RTK Query'] },
          { name: 'GetMyRx — Pharmacy Delivery', role: 'Mobile Developer · Freelance', desc: 'Streamlines medication delivery with optimised route generation, 15–20 multi-order delivery, and barcode scanning.', tags: ['React Native', 'Google APIs'] },
        ].map(p => (
          <div className="card" key={p.name}>
            <div className="pname">{p.name}</div>
            <div className="prole">{p.role}</div>
            <div className="pdesc">{p.desc}</div>
            <div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'skills',
    label: 'Skills',
    color: '#cc44aa',
    colorHex: 0xcc44aa,
    r: 2.0,
    dist: 50,
    spd: 0.0022,
    ang: 5.1,
    incl: -0.07,
    content: (
      <>
        <div className="ptag">04 — Skills</div>
        <h2 className="ptitle">Technical Stack</h2>
        {[
          { cat: 'Frontend', skills: ['React', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Framer Motion'] },
          { cat: 'Backend', skills: ['Node.js', 'FastAPI', 'Python', 'JavaScript', 'REST APIs', 'WebSocket', 'Socket.IO'] },
          { cat: 'Databases', skills: ['MongoDB', 'MySQL', 'CouchDB', 'Redis', 'Firebase', 'Firestore'] },
          { cat: 'State Management', skills: ['Redux', 'Redux Toolkit', 'Redux Thunk', 'Redux Saga', 'RTK Query', 'Recoil', 'MobX', 'Context API'] },
          { cat: 'DevOps & Cloud', skills: ['Docker', 'Docker Compose', 'Microservices', 'AWS', 'Git'] },
          { cat: 'Testing & Other', skills: ['Jest', 'Mocha', 'Chai', 'Twilio', 'GetStream', 'Payment Gateway', 'Google APIs'] },
        ].map(({ cat, skills }) => (
          <div className="skcat" key={cat}>
            <div className="skcat-n">{cat}</div>
            <div className="sktags">{skills.map(s => <span className="skt" key={s}>{s}</span>)}</div>
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'education',
    label: 'Education',
    color: '#f4d03f',
    colorHex: 0xf4d03f,
    r: 4.5,
    dist: 66,
    spd: 0.0015,
    ang: 0.3,
    incl: 0.05,
    big: true,
    moons: 3,
    content: (
      <>
        <div className="ptag">05 — Education</div>
        <h2 className="ptitle">Academic Background</h2>
        <div className="edu-card">
          <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '.3rem', color: 'var(--text)' }}>Bachelor of Science (BSc)</div>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '.4rem' }}>Software Engineering</div>
          <div style={{ fontSize: '.88rem', color: 'var(--text-muted)' }}>Cardiff Metropolitan University</div>
          <div style={{ fontSize: '.75rem', color: 'var(--text-dim)', marginTop: '.3rem' }}>Graduated 2023</div>
        </div>
      </>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    color: '#5dade2',
    colorHex: 0x5dade2,
    r: 2.3,
    dist: 84,
    spd: 0.001,
    ang: 2.4,
    incl: -0.09,
    rings: true,
    content: (
      <>
        <div className="ptag">06 — Contact</div>
        <h2 className="ptitle">Get In Touch</h2>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="ci"><div className="cico">✉</div><span>kalanaheshan47@gmail.com</span></div>
          <div className="ci"><div className="cico">📞</div><span>+94 70 5274897</span></div>
          <div className="ci"><div className="cico" style={{ fontWeight: 700, fontSize: '.75rem' }}>in</div><span>LinkedIn Profile</span></div>
        </div>
        <ContactForm />
      </>
    ),
  },
]

function ContactForm() {
  const [sent, setSent] = React.useState(false)
  return (
    <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
      <div className="fg"><label>Your Name</label><input type="text" placeholder="John Doe" /></div>
      <div className="fg"><label>Email Address</label><input type="email" placeholder="john@example.com" /></div>
      <div className="fg"><label>Message</label><textarea placeholder="I'd love to discuss a project with you..." /></div>
      <button type="submit" className="sbtn">Send Message →</button>
      {sent && (
        <div style={{ marginTop: '.9rem', padding: '.7rem', borderRadius: 8, background: 'rgba(68,204,136,.18)', border: '1px solid rgba(68,204,136,.38)', color: '#44cc88', fontSize: '.82rem', textAlign: 'center' }}>
          Message sent! I'll get back to you soon. 🚀
        </div>
      )}
    </form>
  )
}

// React must be in scope for JSX in sections.jsx
import React from 'react'
