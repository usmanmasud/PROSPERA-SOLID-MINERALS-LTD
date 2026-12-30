import { company, minerals, services } from './company.js'
import DrillCore from './DrillCore.jsx'
import Contact from './Contact.jsx'

export default function App() {
  return (
    <>
      <div className="top">
        <header className="wrap">
          <a className="brand" href="#top">
            <img src="./favicon.svg" alt="" width="32" height="32" />
            {company.name}
          </a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#minerals">Minerals</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="wrap hero" id="top">
          <h1>Solid minerals, from the ground to the buyer.</h1>
          <p>We explore, source, process, trade and supply solid minerals.</p>
          <a className="button" href="#contact">Make an enquiry</a>
        </div>
        <DrillCore />
      </div>

      <main>
        <section id="services" className="wrap split">
          <h2>What we do</h2>
          <dl>
            {services.map((s) => (
              <div key={s.id} id={s.id}>
                <dt>{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="minerals" className="minerals">
          <div className="wrap">
            <h2>Minerals</h2>
            <p>If the one you want is not listed, ask us.</p>
            <ul>
              {minerals.map((m) => (
                <li key={m.group}>
                  <h3>{m.group}</h3>
                  <p>{m.items}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact />
      </main>

      <footer>
        <div className="wrap">© {new Date().getFullYear()} {company.name} · <a href="./privacy.html">Privacy policy</a></div>
      </footer>
    </>
  )
}
