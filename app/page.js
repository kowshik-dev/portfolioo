import { profile } from './profile';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-top"><span className="mono">/ {project.number}</span><span className="status">{project.status}</span></div>
      <div className="project-art" aria-hidden="true"><span>{project.number}</span><div className="art-grid"/><span className="art-code">&lt;/&gt;</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      {project.href && <a className="project-link" href={project.href}>View project ↗</a>}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="header wrap">
        <a className="logo" href="#top">k<span>.</span>dev</a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      </header>
      <main id="main" className="wrap">
        <section id="top" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot"/> STUDENT / DEVELOPER</p>
            <h1>Hi, I’m {profile.name}.<br/><span>{profile.headline}</span></h1>
            <p className="intro">{profile.bio}</p>
            <div className="actions"><a className="primary" href="#projects">Explore my work <span>↗</span></a><a className="secondary" href="#contact">Get in touch</a></div>
          </div>
          <div className="terminal" aria-label="Illustrative code snippet">
            <div className="terminal-bar"><span/><span/><span/><small>profile.js</small></div>
            <pre><code><span className="muted">// Hello, world!</span>{'\n'}<span className="purple">const</span> developer = {'{'}{'\n'}  name: <span className="green">"{profile.name}"</span>,{'\n'}  focus: <span className="green">"Web development"</span>,{'\n'}  learning: <span className="purple">true</span>,{'\n'}  curious: <span className="purple">true</span>{'\n'}{'};'}{'\n\n'}<span className="muted">// Always building something.</span></code></pre>
          </div>
        </section>
        <section id="about" className="section about">
          <div><p className="eyebrow">01 / ABOUT ME</p><h2>Curiosity meets code.</h2><p>{profile.about}</p></div>
          <div className="skills"><h3>Tools I’m learning</h3><div className="tags">{profile.skills.map(skill => <span key={skill}>{skill}</span>)}</div><h3>Education</h3><p>{profile.education}</p>{profile.resume && <a className="project-link" href={profile.resume}>View résumé ↗</a>}</div>
        </section>
        <section id="projects" className="section">
          <p className="eyebrow">02 / SELECTED WORK</p><h2>Projects & experiments.</h2><p className="section-intro">A collection of things I’m building and learning from.</p>
          <div className="projects">{profile.projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div>
        </section>
        <section id="contact" className="section contact">
          <p className="eyebrow">03 / CONTACT</p><h2>Let’s build something.</h2><p>Interested in collaborating, sharing ideas, or talking about code?</p>
          <div className="actions">{profile.email && <a className="primary" href={profile.email}>Send an email ↗</a>}{profile.github && <a className="secondary" href={profile.github}>GitHub ↗</a>}{profile.linkedin && <a className="secondary" href={profile.linkedin}>LinkedIn ↗</a>}</div>
          {!profile.email && !profile.github && !profile.linkedin && <p className="muted">Contact links coming soon.</p>}
        </section>
      </main>
      <footer className="footer wrap"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built with Next.js · kowshik.dev</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
