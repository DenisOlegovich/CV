import './Projects.css'

interface Project {
  title: string
  desc: string
  stack: string[]
  link: string
}

const projectStack = ['React', 'TypeScript', 'ChakraUI', 'NodeJS', 'Vite'] as const

const projects: Project[] = [
  {
    title: 'Инвестиционный Портфель',
    desc: 'Веб-приложение для отслеживания инвестиционного портфеля и структуры активов.',
    stack: [...projectStack],
    link: 'https://investor-portfolio-frontend.onrender.com/',
  },
  {
    title: 'DenisHub',
    desc: 'Видеохаб: каталог роликов с фильтрами по категориям и сортировкой, блок рекомендаций и личный кабинет с загрузкой контента.',
    stack: [...projectStack],
    link: 'https://denishub.onrender.com/',
  },
  {
    title: 'Поддержатор',
    desc: 'Веб-приложение для персонализированных открыток с поддержкой.',
    stack: [...projectStack],
    link: 'https://podderzhator.onrender.com/',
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
