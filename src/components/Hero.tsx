import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="grid-overlay" />
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>
      <div className="hero-content">
        <div className="hero-photo">
          <img src="/denis.png" alt="Денис — Frontend Developer" />
        </div>
        <div className="hero-text">
          <span className="hero-badge">&lt;Frontend Developer /&gt;</span>
          <h1 className="hero-title">
            <span className="title-line">Привет, я</span>
            <span className="title-name">Денис</span>
          </h1>
        <p className="hero-desc">
          Создаю быстрые, отзывчивые и удобные веб-приложения. 
          Пишу чистый код, думаю о UX и слежу за трендами.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">Мои проекты</a>
          <a href="#contact" className="btn btn-outline">Связаться</a>
        </div>
        </div>
      </div>
      <div className="hero-code">
        <pre><code>{`const dev = {
  stack: ['React', 'TypeScript', 'CSS'],
  passion: 'UI/UX',
  status: 'open to work'
};`}</code></pre>
      </div>
    </section>
  )
}

export default Hero
