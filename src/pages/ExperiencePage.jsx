import './ExperiencePage.css'

const experiences = [
  {
    role: 'Undergraduate Research Intern',
    company: 'Terrepower',
    period: '2025 – Present',
    description: 'Provided consultancy and research for the development of sustainable energy solutions using AI-based auditing.',
  },
  {
    role: 'Analytics and Development Intern',
    company: 'Leander Dosa Batter Delivery',
    period: '2025 – 2025',
    description: 'Developed UI components, fixed bugs, and contributed to several client projects',
  },
]

export default function ExperiencePage() {
  return (
    <main className="page experience-page">
      <header className="page-header">
        <span className="page-label">Experience</span>
        <h1 className="page-title">Experience</h1>
      </header>

      <section className="experience-list">
        {experiences.map((exp, i) => (
          <article key={i} className="experience-card">
            <div className="experience-meta">
              <h2 className="experience-role">{exp.role}</h2>
              <span className="experience-company">{exp.company}</span>
              <span className="experience-period">{exp.period}</span>
            </div>
            <p className="experience-description">{exp.description}</p>
          </article>
        ))}
      </section>

      <footer className="page-footer">
        <p>© {new Date().getFullYear()} — Built with React</p>
      </footer>
    </main>
  )
}
