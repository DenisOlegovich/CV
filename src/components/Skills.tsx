import './Skills.css'

interface SkillGroup {
  category: string
  items: string[]
}

const skills: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML5', 'CSS3'] },
  { category: 'Стилизация', items: ['Tailwind', 'Chakra UI', 'Styled Components', 'CSS Modules', 'SASS'] },
  { category: 'Инструменты', items: ['Vite', 'Webpack', 'Git', 'Figma', 'VS Code'] },
]

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="section-header">
        <span className="section-tag">02.</span>
        <h2 className="section-title">Навыки</h2>
      </div>
      <div className="skills-grid">
        {skills.map((group) => (
          <div key={group.category} className="skill-group">
            <h3 className="skill-category">{group.category}</h3>
            <ul className="skill-list">
              {group.items.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
