import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="contact-card">
        <span className="section-tag">04.</span>
        <h2 className="section-title contact-title">Связаться</h2>
        <p className="contact-desc">
          Ищете frontend-разработчика? Напишите Денису — обсудим ваш проект.
        </p>
        <div className="contact-links">
          <a href="mailto:Den9055902096@gmail.com" className="contact-link">
            <span className="contact-icon">✉</span>
            Den9055902096@gmail.com
          </a>
          <a href="https://t.me/DenisOlegovich1992" target="_blank" rel="noopener noreferrer" className="contact-link">
            <span className="contact-icon">✈</span>
            https://t.me/DenisOlegovich1992
          </a>
          <a href="https://github.com/DenisOlegovich" target="_blank" rel="noopener noreferrer" className="contact-link">
            <span className="contact-icon">⌘</span>
            https://github.com/DenisOlegovich
          </a>
        </div>
      </div>
      <footer className="footer">
        <p>© {new Date().getFullYear()} — Денис, React Frontend Developer</p>
      </footer>
    </section>
  )
}

export default Contact
