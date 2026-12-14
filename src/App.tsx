import { Playground } from './components/Playground';
import { StrengthVisual } from './components/Strength';
import { experience, profile, stack, strengths, work } from './content';

const tiles = Array.from({ length: 48 }, (_, i) => i);

export function App() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <span className="mono">{profile.initials}</span>
          {profile.name}
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#strengths">Approach</a>
          <a href="#playground">Playground</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="btn light small" href={`mailto:${profile.email}`}>
          Let’s talk
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="tiles" aria-hidden="true">
            {tiles.map((i) => (
              <span key={i} />
            ))}
          </div>
          <div className="hero-copy">
            <h1>
              <b>Design systems</b> and the <b>product screens</b> built on them
            </h1>
            <p>
              UI engineer working between Figma and production React and TypeScript. I started a
              design system that runs in two products and help product teams move onto it every day.
            </p>
            <div className="actions">
              <a className="btn light" href={`mailto:${profile.email}`}>
                Let’s talk
              </a>
              <a className="btn ghost" href="#work">
                See my work
              </a>
            </div>
          </div>
          <img className="portrait" src={profile.photo} alt={profile.name} width={760} height={780} />
        </section>

        <ul className="stack-strip" aria-label="Tools I work with">
          {stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>

        <section id="work" className="section">
          <div className="section-head">
            <p className="eyebrow">Work</p>
            <h2>Systems and products at PROS</h2>
          </div>
          <div className="work-grid">
            {work.map((item, i) => (
              <article key={item.title} className={i % 2 ? 'work-card offset' : 'work-card'}>
                <div className="work-frame">
                  {item.image ? (
                    <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                  ) : (
                    <p className="work-word" aria-hidden="true">
                      {item.title}
                    </p>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <ul className="tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="strengths" className="section">
          <div className="section-head">
            <p className="eyebrow">Approach</p>
            <h2>How I work with design and engineering</h2>
          </div>
          <div className="bento">
            {strengths.map((item) => (
              <article key={item.title} className={`bento-card ${item.visual}`}>
                <StrengthVisual kind={item.visual} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="playground" className="section">
          <div className="section-head center">
            <p className="eyebrow">Playground</p>
            <h2>One component, any brand</h2>
            <p>Change the theme and the component follows. Nothing in its code changes.</p>
          </div>
          <Playground />
        </section>

        <section id="experience" className="section">
          <div className="section-head center">
            <p className="eyebrow">Experience</p>
            <h2>Where I’ve worked</h2>
          </div>
          <div className="experience">
            <div className="exp-photo" aria-hidden="true">
              <div className="tiles">
                {tiles.slice(0, 30).map((i) => (
                  <span key={i} />
                ))}
              </div>
              <img src={profile.photo} alt="" />
            </div>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company}>
                  <p className="company">{job.company}</p>
                  <h3>
                    {job.role} <span>{job.dates}</span>
                  </h3>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
              <li>
                <p className="company">Plovdiv University</p>
                <h3>
                  BSc Software Technologies and Design <span>2024 – 2026</span>
                </h3>
              </li>
            </ol>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>
            Let’s build something <b>that scales</b>
          </h2>
          <p>
            Open to frontend and design system roles. Based in {profile.location}, working hybrid or
            remote.
          </p>
          <div className="actions">
            <a className="btn light" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn ghost" href={profile.figma} target="_blank" rel="noreferrer">
              Figma portfolio
            </a>
          </div>
          <p className="phone">{profile.phone}</p>
        </section>
      </main>

      <footer className="footer">© 2026 {profile.name}</footer>
    </>
  );
}
