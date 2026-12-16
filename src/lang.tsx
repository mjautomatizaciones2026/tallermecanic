import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "ca";

const dict = {
  es: {
    nav_repairs: "Reparaciones",
    nav_book: "Reserva",
    nav_reviews: "Opiniones",
    nav_location: "Ubicación",
    cta_quote: "Pedir cita",
    eyebrow: "Mecánica y chapa",
    hero_title: "Tu coche, en buenas manos",
    hero_lead: "Reserva tu hora online, elige la reparación y te avisamos por WhatsApp cuando tu coche esté listo.",
    btn_book: "Reservar hora",
    btn_whatsapp: "Escribir por WhatsApp",
    step1_title: "Elige la reparación",
    step1_text: "Desde un cambio de aceite hasta una reparación de varios días.",
    step2_title: "Elige el día y la hora",
    step2_text: "Solo ves los huecos que realmente caben en el taller.",
    step3_title: "Te avisamos",
    step3_text: "Por WhatsApp, cuando tu coche esté listo para recoger.",
    repairs_title: "Reparaciones",
    repairs_lead: "Tiempos orientativos. Los confirmamos al reservar.",
    b_step1: "1. Elige la reparación",
    b_est: "Tiempo orientativo:",
    b_step2: "2. Elige el día",
    b_free: "Hay hueco",
    b_full: "Completo",
    b_closed: "Cerrado",
    b_step3_time: "3. Elige la hora",
    b_step3_car: "3. Confirma la entrada del coche",
    b_closed_day: "El taller está cerrado este día. Elige otro.",
    b_no_slots: "Sin huecos para este servicio este día.",
    b_days_text: "Dejas el coche el {a} a las {b} y lo recoges aprox. el {c}.",
    b_days_none: "No queda un puesto libre para una reparación de este tipo a partir de este día. Prueba otro día.",
    b_step4: "4. Tus datos",
    b_name: "Nombre",
    b_phone: "Teléfono",
    b_confirm: "Reservar por WhatsApp",
    b_taken: "Ese hueco acaba de ocuparse. Elige otro.",
    b_sent: "Reserva enviada: {svc}, {when}.",
    b_msg: "Hola, quiero reservar: {svc} ({when}). Nombre: {name}. Teléfono: {phone}.",
    b_when_time: "{day} a las {time}",
    b_when_days: "entrega {d} a las {t} y recogida aprox. {e}",
    reviews_title: "Opiniones de clientes",
    location_title: "Ubicación",
    address: "Dirección",
    hours: "Horario",
    phone: "Teléfono",
    map_title: "Mapa del taller",
    footer_rights: "Todos los derechos reservados",
    lang_label: "Idioma",
    b_brand: "Marca",
    b_model: "Modelo",
    b_plate: "Matrícula",
    b_step5: "5. Foto de la ficha técnica",
    b_ficha_help: "Haz una foto de la ficha técnica (permiso de circulación) con el móvil. Se guarda solo para el taller.",
    b_ficha_take: "Hacer foto de la ficha técnica",
    b_ficha_done: "Foto lista: {name}",
    b_privacy: "Acepto que el taller guarde mis datos y la ficha técnica para gestionar esta reparación.",
    b_sending: "Enviando...",
    b_saved: "Reserva guardada. El taller la verá y te confirmará por WhatsApp.",
    b_error: "No hemos podido guardar la reserva. Inténtalo de nuevo.",
    b_load_error: "No podemos cargar los huecos ahora mismo. Inténtalo más tarde.",
    nav_panel: "Área del mecánico",
  },
  ca: {
    nav_repairs: "Reparacions",
    nav_book: "Reserva",
    nav_reviews: "Opinions",
    nav_location: "Ubicació",
    cta_quote: "Demanar cita",
    eyebrow: "Mecànica i xapa",
    hero_title: "El teu cotxe, en bones mans",
    hero_lead: "Reserva la teva hora online, tria la reparació i t’avisem per WhatsApp quan el cotxe estigui a punt.",
    btn_book: "Reservar hora",
    btn_whatsapp: "Escriure per WhatsApp",
    step1_title: "Tria la reparació",
    step1_text: "Des d’un canvi d’oli fins a una reparació de diversos dies.",
    step2_title: "Tria el dia i l’hora",
    step2_text: "Només veus els buits que realment caben al taller.",
    step3_title: "T’avisem",
    step3_text: "Per WhatsApp, quan el cotxe estigui a punt per recollir.",
    repairs_title: "Reparacions",
    repairs_lead: "Temps orientatius. Els confirmem en reservar.",
    b_step1: "1. Tria la reparació",
    b_est: "Temps orientatiu:",
    b_step2: "2. Tria el dia",
    b_free: "Hi ha lloc",
    b_full: "Complet",
    b_closed: "Tancat",
    b_step3_time: "3. Tria l’hora",
    b_step3_car: "3. Confirma l’entrada del cotxe",
    b_closed_day: "El taller està tancat aquest dia. Tria’n un altre.",
    b_no_slots: "No hi ha buits per a aquest servei aquest dia.",
    b_days_text: "Deixes el cotxe el {a} a les {b} i el recol·lectes aprox. el {c}.",
    b_days_none: "No queda cap lloc lliure per a una reparació d’aquest tipus a partir d’aquest dia. Prova un altre dia.",
    b_step4: "4. Les teves dades",
    b_name: "Nom",
    b_phone: "Telèfon",
    b_confirm: "Reservar per WhatsApp",
    b_taken: "Aquest buit acaba d’ocupar-se. Tria’n un altre.",
    b_sent: "Reserva enviada: {svc}, {when}.",
    b_msg: "Hola, vull reservar: {svc} ({when}). Nom: {name}. Telèfon: {phone}.",
    b_when_time: "{day} a les {time}",
    b_when_days: "entrega {d} a les {t} i recollida aprox. {e}",
    reviews_title: "Opinions de clients",
    location_title: "Ubicació",
    address: "Adreça",
    hours: "Horari",
    phone: "Telèfon",
    map_title: "Mapa del taller",
    footer_rights: "Tots els drets reservats",
    lang_label: "Idioma",
    b_brand: "Marca",
    b_model: "Model",
    b_plate: "Matrícula",
    b_step5: "5. Foto de la fitxa tècnica",
    b_ficha_help: "Fes una foto de la fitxa tècnica (permís de circulació) amb el mòbil. Només la veu el taller.",
    b_ficha_take: "Fer foto de la fitxa tècnica",
    b_ficha_done: "Foto llesta: {name}",
    b_privacy: "Accepto que el taller guardi les meves dades i la fitxa tècnica per gestionar aquesta reparació.",
    b_sending: "Enviant...",
    b_saved: "Reserva guardada. El taller la veurà i t’ho confirmarà per WhatsApp.",
    b_error: "No hem pogut guardar la reserva. Torna-ho a provar.",
    b_load_error: "Ara mateix no podem carregar els buits. Torna-ho a provar més tard.",
    nav_panel: "Àrea del mecànic",
  },
} as const;

export type Key = keyof typeof dict.es;

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key, vars?: Record<string, string | number>) => string;
  locale: string;
};

const LangCtx = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("taller-lang");
    if (saved === "ca" || saved === "es") return saved;
  } catch {
    /* sin almacenamiento */
  }
  return navigator.language?.toLowerCase().startsWith("ca") ? "ca" : "es";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("taller-lang", lang);
    } catch {
      /* ignorar */
    }
  }, [lang]);

  const value: Ctx = {
    lang,
    setLang: setLangState,
    locale: lang === "ca" ? "ca-ES" : "es-ES",
    t: (k, vars) => {
      let s: string = dict[lang][k];
      if (vars) for (const [name, v] of Object.entries(vars)) s = s.split(`{${name}}`).join(String(v));
      return s;
    },
  };
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang fuera de LangProvider");
  return ctx;
}
