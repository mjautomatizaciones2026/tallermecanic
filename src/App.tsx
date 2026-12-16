import { BookingWidget } from "./components/BookingWidget";
import { reviews, shop } from "./config";

const wa = (text: string) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;

export function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">{shop.name}</a>
        <nav>
          <a href="#reparaciones">Reparaciones</a>
          <a href="#reserva">Reserva</a>
          {reviews.length > 0 && <a href="#opiniones">Opiniones</a>}
          <a href="#visitanos">Visítanos</a>
        </nav>
        <a className="btn-cta" href="#reserva">Pedir cita</a>
      </header>

      <section className="hero" id="inicio" style={{ backgroundImage: "url(/taller.jpg)" }}>
        <div className="hero-inner">
          <p className="eyebrow">{shop.city} · Mecánica y chapa</p>
          <h1>Tu coche, en buenas manos</h1>
          <p className="hero-lead">
            Reserva tu hora online, elige la reparación y te avisamos por WhatsApp cuando tu coche esté listo.
          </p>
          <div className="hero-actions">
            <a className="btn-cta big" href="#reserva">Reservar hora</a>
            <a className="btn-ghost" href={wa("Hola, quiero información sobre el taller.")} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="steps-inner">
          <div><span>1</span><strong>Elige la reparación</strong><p>Desde un cambio de aceite hasta una reparación de varios días.</p></div>
          <div><span>2</span><strong>Elige el día y la hora</strong><p>Solo ves los huecos que realmente caben en el taller.</p></div>
          <div><span>3</span><strong>Te avisamos</strong><p>Por WhatsApp, cuando tu coche esté listo para recoger.</p></div>
        </div>
      </section>

      <section className="section" id="reparaciones">
        <h2>Reparaciones</h2>
        <p className="section-lead">Tiempos orientativos. Los confirmamos al reservar.</p>
        <BookingWidget />
      </section>

      {reviews.length > 0 && (
        <section className="section alt" id="opiniones">
          <h2>Opiniones de clientes</h2>
          <div className="cards">
            {reviews.map((r, i) => (
              <article className="card" key={i}>
                <p className="stars" aria-label={`${r.stars} de 5 estrellas`}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</p>
                <p>“{r.text}”</p>
                <strong>{r.author}</strong>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section" id="visitanos">
        <h2>Visítanos</h2>
        <div className="visit">
          <ul className="info">
            <li><strong>Dirección</strong><span>{shop.address}, {shop.city}</span></li>
            <li><strong>Horario</strong>{shop.hours.map(([d, h]) => <span key={d}>{d}: {h}</span>)}</li>
            <li><strong>Teléfono</strong><span>{shop.phone}</span></li>
          </ul>
          {shop.mapQuery && (
            <iframe
              className="map"
              title="Mapa del taller"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`}
            />
          )}
        </div>
      </section>

      <footer className="site-footer">
        <span>{shop.name} · {shop.city}</span>
        <span>© 2026 {shop.name}</span>
      </footer>
    </>
  );
}
