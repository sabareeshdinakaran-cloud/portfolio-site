import '../App.css'

export default function AboutPage() {
  return (
    <main className="page about-page">
      <header className="about-header">
        <span className="about-label">About</span>
        <h1 className="about-title">About Me</h1>
      </header>

      <section className="about-content">
        <div className="about-card about-intro">
          <div className="intro-text">
            <p className="lead">
              Hi, My name is Sabareesh and I'm a developer and creator who loves building things for the web.
            </p>
            <p>
              I enjoy turning ideas into clean, thoughtful interfaces and experiences.
              When I'm not coding, you might find me making music or playing games.
            </p>
          </div>
          <div className="about-photo">
            {/* Replace src with your own image path */}
            <img src="/profile.jpg" alt="Sabareesh" />
          </div>
        </div>

        <div className="about-card about-details">
          <h2 className="section-title">What I do</h2>
          <ul className="skills-list">
            <li>Front-end development (React, HTML, CSS)</li>
            <li>UI/UX and responsive design</li>
            <li>Consultancy, Research and Development</li>
          </ul>
        </div>

      </section>

      <footer className="page-footer">
        <p>© {new Date().getFullYear()} — Built with React</p>
      </footer>
    </main>
  )
}
