import { BookingWidget } from "./components/BookingWidget";
import { services, shop } from "./config";

const wa = (text: string) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;

export function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">{shop.name}</a>
        <nav>
          <a href="#servicios">Servicios</a>
          <a href="#reserva">Reserva</a>
          <a href="#visitanos">Visítanos</a>
        </nav>
        <a className="btn-cta" href="#reserva">Cita</a>
      </header>

      <section className="hero" id="inicio" style={{ backgroundImage: "url(/taller.jpg)" }}>
        <div className="hero-inner">
          <p className="eyebrow">Mecánica · Revisiones · Diagnóstico</p>
          <h1>Tu coche, en buenas manos</h1>
          <p className="hero-lead">
            Revisiones, frenos, neumáticos y diagnóstico electrónico. Te avisamos por WhatsApp cuando tu coche esté listo.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="#reserva">Pedir cita</a>
            <a className="btn-ghost" href={wa("Hola, quiero información sobre el taller.")} target="_blank" rel="noopener noreferrer">
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="servicios">
        <h2>Servicios</h2>
        <div className="cards">
          {services.map((s) => (
            <article className="card" key={s.id}>
              <h3>{s.name}</h3>
              <p>{s.note}</p>
              <strong className="price">{s.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section alt" id="reserva">
        <h2>Reserva tu hora</h2>
        <p className="section-lead">
          Cada servicio ocupa su tiempo real: un cambio de ruedas tarda 30 minutos y una reparación puede ocupar el taller varios días.
        </p>
        <BookingWidget />
      </section>

      <section className="section" id="visitanos">
        <h2>Visítanos</h2>
        <ul className="info">
          <li>📍 {shop.address}</li>
          <li>🕒 {shop.hours}</li>
          <li>📞 {shop.phone}</li>
          <li>🚗 Recogida y entrega a domicilio (consultar)</li>
        </ul>
      </section>

      <footer className="site-footer">
        <span>{shop.name} · Cita por WhatsApp</span>
        <span>© 2026 {shop.name}</span>
      </footer>
    </>
  );
}
