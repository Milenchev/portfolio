import { Migration } from './components/Migration';
import { Playground } from './components/Playground';
import { process, profile, work } from './content';
import { useTheme } from './theme';

export function App() {
  const { theme, set } = useTheme();

  return (
    <>
      <header className="top">
        <strong>{profile.name}</strong>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="intro">
            <h1>I build design systems and the product screens that run on them.</h1>
            <p>
              I work between design and engineering: Figma on one side, React and TypeScript on the
              other, and product engineers next to me every day.
            </p>
            <p className="aside">
              This page is built on design tokens. Change the theme and everything follows.
            </p>
          </div>
          <Playground theme={theme} set={set} />
        </section>

        <section id="work">
          <h2>Selected work at PROS</h2>
          {work.map((item) => {
            const image = 'image' in item ? item.image : undefined;
            const details = (
              <>
                <ul>
                  {item.did.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <ul className="stack" aria-label="Tools">
                  {item.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </>
            );
            return image ? (
              <article key={item.title} className="case with-image">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {details}
                </div>
                <figure className="case-image">
                  <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
                </figure>
              </article>
            ) : (
              <article key={item.title} className="case">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <div>{details}</div>
              </article>
            );
          })}
        </section>

        <Migration />

        <section id="process">
          <h2>How a change travels</h2>
          <ol className="steps">
            {process.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="contact">
          <h2>Let’s talk</h2>
          <p>
            I’m interested in frontend and design system work. Based in {profile.location}.
          </p>
          <p>
            {profile.email} · {profile.phone}
          </p>
          <div className="links">
            {profile.email && <a className="button" href={`mailto:${profile.email}`}>Email me</a>}
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
              Message me on LinkedIn
            </a>
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.figma && <a href={profile.figma} target="_blank" rel="noreferrer">Design work in Figma</a>}
          </div>
        </section>
      </main>
    </>
  );
}
