import './About.css'

function About() {
  return (
    <section id="about" className="about section">
      <div className="section-header">
        <span className="section-tag">01.</span>
        <h2 className="section-title">Обо мне</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>
            Frontend-разработчик с фокусом на React-экосистеме. 
            Увлекаюсь созданием интерактивных интерфейсов, уделяю внимание 
            производительности и доступности.
          </p>
          <p>
            Работаю с современным стеком: React, TypeScript, 
            state management, CSS-in-JS и нативным CSS. 
            Люблю чистую архитектуру и переиспользуемые компоненты.
          </p>
        </div>
        <div className="about-highlights">
          <div className="highlight">
            <span className="highlight-value">3+</span>
            <span className="highlight-label">лет опыта</span>
          </div>
          <div className="highlight">
            <span className="highlight-value">20+</span>
            <span className="highlight-label">проектов</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
