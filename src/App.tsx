import { BookingWidget } from "./components/BookingWidget";
import { reviews, shop } from "./config";
import { LangProvider, useLang } from "./lang";
import { MechanicPanel } from "./components/MechanicPanel";
import { useEffect, useState } from "react";

const wa = (text: string) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;

export function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

function Page() {
  const { t, lang, setLang } = useLang();
  const hours = shop.hours[lang];
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const isPanel = hash === "#panel";

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">{shop.name}</a>
        <nav>
          <a href="#reparaciones">{t("nav_repairs")}</a>
          <a href="#reserva">{t("nav_book")}</a>
          {reviews.length > 0 && <a href="#opiniones">{t("nav_reviews")}</a>}
          <a href="#ubicacion">{t("nav_location")}</a>
          <a href="#panel">{t("nav_panel")}</a>
        </nav>
        <div className="header-right">
          <div className="lang" role="group" aria-label={t("lang_label")}>
            <button type="button" aria-pressed={lang === "es"} className={lang === "es" ? "is-on" : ""} onClick={() => setLang("es")}>ES</button>
            <button type="button" aria-pressed={lang === "ca"} className={lang === "ca" ? "is-on" : ""} onClick={() => setLang("ca")}>CAT</button>
          </div>
          <a className="btn-cta" href="#reserva">{t("cta_quote")}</a>
        </div>
      </header>

      {isPanel ? <MechanicPanel /> : (
        <>
      <section className="hero" id="inicio">
        <div className="hero-bg" aria-hidden="true" />
        <img className="hero-photo" src="/workshop.png" alt={t("location_title")} />
        <div className="hero-inner">
          <div className="hero-text">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{t("hero_title")}</h1>
          <p className="hero-lead">{t("hero_lead")}</p>
          <div className="hero-actions">
            <a className="btn-cta big" href="#reserva">{t("btn_book")}</a>
            <a className="btn-ghost" href={wa(lang === "ca" ? "Hola, vull informació sobre el taller." : "Hola, quiero información sobre el taller.")} target="_blank" rel="noopener noreferrer">
              {t("btn_whatsapp")}
            </a>
          </div>
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="steps-inner">
          <div><span>1</span><strong>{t("step1_title")}</strong><p>{t("step1_text")}</p></div>
          <div><span>2</span><strong>{t("step2_title")}</strong><p>{t("step2_text")}</p></div>
          <div><span>3</span><strong>{t("step3_title")}</strong><p>{t("step3_text")}</p></div>
        </div>
      </section>

      <section className="section" id="reparaciones">
        <h2>{t("repairs_title")}</h2>
        <p className="section-lead">{t("repairs_lead")}</p>
        <div id="reserva">
          <BookingWidget />
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section alt" id="opiniones">
          <h2>{t("reviews_title")}</h2>
          <div className="cards">
            {reviews.map((r, i) => (
              <article className="card" key={i}>
                <p className="stars" aria-label={`${r.stars} / 5`}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</p>
                <p>“{r.text}”</p>
                <strong>{r.author}</strong>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section" id="ubicacion">
        <h2>{t("location_title")}</h2>
        <div className="visit">
          <ul className="info">
            <li><strong>{t("address")}</strong><span>{shop.address}, {shop.city}</span></li>
            <li><strong>{t("hours")}</strong>{hours.map(([d, h]) => <span key={d}>{d}: {h}</span>)}</li>
            <li><strong>{t("phone")}</strong><span>{shop.phone}</span></li>
          </ul>
          {shop.mapQuery && (
            <iframe
              className="map"
              title={t("map_title")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`}
            />
          )}
        </div>
      </section>

        </>
      )}

      <footer className="site-footer">
        <span>{shop.name} · {shop.city}</span>
        <span>© 2026 {shop.name} · {t("footer_rights")}</span>
      </footer>
    </>
  );
}
