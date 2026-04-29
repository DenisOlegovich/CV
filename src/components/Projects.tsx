import './Projects.css'

interface Project {
  title: string
  desc: string
  stack: string[]
  link: string
}

const projects: Project[] = [
  {
    title: 'Инвестиционный Портфель',
    desc: 'Веб-приложение для отслеживания инвестиционного портфеля и структуры активов.',
    stack: ['React', 'TypeScript', 'Vite'],
    link: 'https://investor-portfolio-frontend.onrender.com/',
  },
  {
    title: 'DenisHub',
    desc: 'Видеохаб: каталог роликов с фильтрами по категориям и сортировкой, блок рекомендаций и личный кабинет с загрузкой контента.',
    stack: ['React', 'TypeScript'],
    link: 'https://denishub.onrender.com/',
  },
  {
    title: 'Task Manager',
    desc: 'Приложение для управления задачами с drag-and-drop и фильтрами.',
    stack: ['React', 'Redux', 'Tailwind'],
    link: '#',
  },
  {
    title: 'Portfolio Template',
    desc: 'Шаблон портфолио с анимациями и тёмной темой.',
    stack: ['React', 'Framer Motion'],
    link: '#',
  },
]

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="section-header">
        <span className="section-tag">03.</span>
        <h2 className="section-title">Проекты</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="project-tech">{tech}</span>
                ))}
              </div>
            </div>
            <a href={project.link} className="project-link" aria-label={`Перейти к ${project.title}`}>
              →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
