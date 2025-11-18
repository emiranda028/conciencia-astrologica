"use client";

const ASTROLOGER_NAME = "Yamila E. Miranda";
const WHATSAPP_LINK = "https://wa.me/5492345418034";
const EMAIL = "yamilamiranda7@gmail.com";
const CALENDAR_LINK = ""; // si usa Calendly más adelante, acá va el link

const ZODIAC_SIGNS = [
  { symbol: "♈︎", className: "zodiac-1" },
  { symbol: "♉︎", className: "zodiac-2" },
  { symbol: "♊︎", className: "zodiac-3" },
  { symbol: "♋︎", className: "zodiac-4" },
  { symbol: "♌︎", className: "zodiac-5" },
  { symbol: "♍︎", className: "zodiac-6" },
  { symbol: "♎︎", className: "zodiac-7" },
  { symbol: "♏︎", className: "zodiac-8" },
  { symbol: "♐︎", className: "zodiac-9" },
  { symbol: "♑︎", className: "zodiac-10" },
  { symbol: "♒︎", className: "zodiac-11" },
  { symbol: "♓︎", className: "zodiac-12" },
];

const PLANETS = [
  { label: "☉", className: "planet-1" }, // Sol
  { label: "☽", className: "planet-2" }, // Luna
  { label: "☿", className: "planet-3" }, // Mercurio
  { label: "♀", className: "planet-4" }, // Venus
  { label: "♂", className: "planet-5" }, // Marte
  { label: "♃", className: "planet-6" }, // Júpiter
  { label: "♄", className: "planet-7" }, // Saturno
  { label: "♅", className: "planet-8" }, // Urano
  { label: "♆", className: "planet-9" }, // Neptuno
  { label: "♇", className: "planet-10" }, // Plutón
];

function FloatingZodiac() {
  return (
    <div className="zodiac-layer" aria-hidden="true">
      {ZODIAC_SIGNS.map((z, i) => (
        <span key={i} className={`zodiac-floating ${z.className}`}>
          {z.symbol}
        </span>
      ))}
    </div>
  );
}

function FloatingPlanets() {
  return (
    <div className="planet-layer" aria-hidden="true">
      {PLANETS.map((p, i) => (
        <span key={i} className={`planet-floating ${p.className}`}>
          {p.label}
        </span>
      ))}
    </div>
  );
}


export default function HomePage() {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* CAPAS DE FONDO */}
      <FloatingZodiac />
      <FloatingPlanets />

      {/* NAV */}
      <header className="ca-nav">

        <div className="ca-nav-inner">
          <div className="ca-logo">
            <div className="ca-logo-orb" />
            <div className="ca-logo-text">Conciencia Astrológica</div>
          </div>
          <nav className="ca-nav-links">
            <button onClick={() => scrollToId("servicios")} className="link-btn">
              Servicios
            </button>
            <button onClick={() => scrollToId("sobremi")} className="link-btn">
              Sobre mí
            </button>
            <button onClick={() => scrollToId("testimonios")} className="link-btn">
              Testimonios
            </button>
            <button onClick={() => scrollToId("contacto")} className="link-btn">
              Reservar
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="ca-hero ca-section">
          <div>
            <div className="ca-pill">
              <span className="ca-pill-dot" />
              Astrología aplicada a la vida real
            </div>
            <h1 className="ca-hero-title">
              Comprender tu energía es el primer paso para{" "}
              <span>tomar mejores decisiones</span>.
            </h1>
            <p className="ca-hero-text">
              En <strong>Conciencia Astrológica</strong> trabajamos con cartas
              natales, revolución solar, compatibilidades energéticas y
              astrología aplicada a inversiones para acompañarte en procesos de
              autoconocimiento, vínculos y decisiones importantes.
            </p>
            <div className="ca-hero-actions">
              <button
                className="ca-btn-primary"
                onClick={() => scrollToId("contacto")}
              >
                Reservar sesión ahora
                <span>↗</span>
              </button>
              <button
                className="ca-btn-ghost"
                onClick={() => scrollToId("servicios")}
              >
                Ver servicios
              </button>
            </div>
            <p className="ca-hero-tagline">
              Cartas natales • Revolución solar • Compatibilidades energéticas •
              Astrología para inversiones
            </p>
          </div>

          {/* Tarjeta hero derecha */}
          <aside className="ca-hero-card">
            <div className="ca-hero-card-orbit" />
            <div className="ca-hero-card-inner">
              <div className="ca-hero-card-title">Lectura en profundidad</div>
              <div className="ca-hero-card-sign">Sesión 1 a 1 online</div>
              <p className="ca-hero-text" style={{ fontSize: "0.85rem" }}>
                Recibís tu lectura en vivo + audio de la sesión para volver a
                escuchar cuando lo necesites.
              </p>
              <div className="ca-hero-card-grid">
                <div className="ca-pill-card">
                  ✦ Carta natal: identidad, emociones y propósito.
                </div>
                <div className="ca-pill-card">
                  ✦ Revolución solar: energía del año y momentos clave.
                </div>
                <div className="ca-pill-card">
                  ✦ Compatibilidades: vínculos, aprendizajes y dinámica.
                </div>
                <div className="ca-pill-card">
                  ✦ Inversiones: ciclos de expansión y cautela.
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="ca-section">
          <h2 className="ca-section-title">Servicios</h2>
          <p className="ca-section-subtitle">
            Lecturas claras, profundas y prácticas para acompañarte en tu proceso.
          </p>

          <div className="ca-services-grid">
            {/* Carta natal */}
            <article className="ca-card">
              <div className="ca-card-badge">Autoconocimiento</div>
              <h3 className="ca-card-title">Carta Natal</h3>
              <p className="ca-card-text">
                Una lectura para conocer tu esencia energética, tu emocionalidad y
                tus patrones de vida. Ideal para iniciar un camino de
                autoconocimiento.
              </p>
              <ul className="ca-card-list">
                <li>Análisis completo de tu carta.</li>
                <li>Sesión online de 60 minutos.</li>
                <li>Audio de la sesión incluido.</li>
                <li>Recomendaciones personalizadas.</li>
              </ul>
              <div className="ca-card-footer">
                <span className="ca-price">$ Consultar</span>
                <button
                  className="ca-btn-ghost"
                  onClick={() => scrollToId("contacto")}
                >
                  Agendar
                </button>
              </div>
            </article>

            {/* Revolución Solar */}
            <article className="ca-card">
              <div className="ca-card-badge">Ciclos del año</div>
              <h3 className="ca-card-title">Revolución Solar</h3>
              <p className="ca-card-text">
                Lectura anual para entender la energía disponible en tu año,
                momentos de expansión, desafíos y enfoques clave.
              </p>
              <ul className="ca-card-list">
                <li>Mapa energético de tu año.</li>
                <li>Fechas y períodos relevantes.</li>
                <li>Guía para decisiones importantes.</li>
              </ul>
              <div className="ca-card-footer">
                <span className="ca-price">$ Consultar</span>
                <button
                  className="ca-btn-ghost"
                  onClick={() => scrollToId("contacto")}
                >
                  Agendar
                </button>
              </div>
            </article>

            {/* Astrología para inversiones */}
            <article className="ca-card">
              <div className="ca-card-badge">Inversiones</div>
              <h3 className="ca-card-title">
                Astrología predictiva para inversiones
              </h3>
              <p className="ca-card-text">
                Un servicio enfocado en quienes invierten, emprenden o gestionan
                negocios, integrando ciclos astrológicos a tus decisiones.
              </p>
              <ul className="ca-card-list">
                <li>Calendario personalizado de períodos clave.</li>
                <li>Momentos de expansión vs. cautela.</li>
                <li>Análisis de tu carta y del contexto.</li>
              </ul>
              <div className="ca-card-footer">
                <span className="ca-price">$ Consultar</span>
                <button
                  className="ca-btn-ghost"
                  onClick={() => scrollToId("contacto")}
                >
                  Agendar
                </button>
              </div>
            </article>

            {/* Compatibilidades */}
            <article className="ca-card">
              <div className="ca-card-badge">Vínculos</div>
              <h3 className="ca-card-title">Compatibilidades energéticas</h3>
              <p className="ca-card-text">
                Análisis de sinastría para entender la energía de la relación:
                química, tensiones, aprendizajes y potencial.
              </p>
              <ul className="ca-card-list">
                <li>Parejas, vínculos emergentes o relaciones pasadas.</li>
                <li>Comprender patrones vinculares.</li>
                <li>Mirada profunda y respetuosa.</li>
              </ul>
              <div className="ca-card-footer">
                <span className="ca-price">$ Consultar</span>
                <button
                  className="ca-btn-ghost"
                  onClick={() => scrollToId("contacto")}
                >
                  Agendar
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobremi" className="ca-section">
          <div className="ca-about">
            <div>
              <h2 className="ca-section-title">Sobre mí</h2>
              <p className="ca-section-subtitle">
                Astrología con profundidad, sensibilidad y enfoque práctico.
              </p>
              <p className="ca-about-text">
                Soy <strong>{ASTROLOGER_NAME}</strong>, astróloga especializada en
                astrología psicológica, vincular y predictiva. Acompaño procesos de
                autoconocimiento y toma de decisiones desde una mirada profunda,
                empática y clara.
              </p>
              <p className="ca-about-text">
                Mi enfoque integra el lenguaje simbólico de la astrología con la
                vida cotidiana: decisiones, vínculos, trabajo, dinero y
                crecimiento personal. No se trata de adivinar el futuro, sino de
                <span className="ca-tag"> traer conciencia a tus ciclos internos</span> y
                a la energía que ya está disponible en vos.
              </p>
            </div>
            <div className="ca-contact-card">
              <div>
                <div className="ca-contact-row">
                  <div className="ca-contact-label">Formato</div>
                  <div className="ca-contact-value">
                    Sesiones online (videollamada) + audio grabado.
                  </div>
                </div>
                <div className="ca-contact-row">
                  <div className="ca-contact-label">Ubicación</div>
                  <div className="ca-contact-value">
                    Consultas desde cualquier lugar del mundo.
                  </div>
                </div>
              </div>
              <div className="ca-contact-highlight">
                ✦ Preparar tu fecha, hora y lugar de nacimiento ayuda a que la
                lectura sea más precisa. Si no tenés la hora exacta, lo vemos
                juntas/os antes de la sesión.
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section id="testimonios" className="ca-section">
          <h2 className="ca-section-title">Testimonios</h2>
          <p className="ca-section-subtitle">
            Algunas experiencias de personas que ya tuvieron su lectura.
          </p>

          <div className="ca-testimonials-grid">
            <article className="ca-quote-card">
              “La lectura de mi carta natal me ayudó a poner en palabras cosas que
              sentía hace años. Fue una mezcla de alivio y claridad.”
              <div className="ca-quote-author">— Mariela D.</div>
            </article>
            <article className="ca-quote-card">
              “Con la revolución solar pude entender mejor mi año y dejar de
              pelearme con ciertos procesos. Me dio una hoja de ruta muy concreta.”
              <div className="ca-quote-author">— Lucía G.</div>
            </article>
            <article className="ca-quote-card">
              “El asesoramiento para inversiones me sirvió para ordenar tiempos,
              frenar en momentos de tensión y aprovechar mejor los períodos de
              expansión.”
              <div className="ca-quote-author">— Diego R.</div>
            </article>
          </div>
        </section>

        {/* BLOG / CONTENIDO SIMPLE */}
        <section className="ca-section">
          <h2 className="ca-section-title">Contenido y reflexión</h2>
          <p className="ca-section-subtitle">
            Algunas ideas que trabajamos en sesiones y en el canal Conciencia
            Astrológica.
          </p>

          <div className="ca-blog-grid">
            <article className="ca-blog-card">
              <div className="ca-blog-tag">Autoconocimiento</div>
              <div className="ca-blog-title">
                ¿Qué revela tu ascendente sobre cómo encarás la vida?
              </div>
              <p>
                El ascendente habla de tu forma de entrar al mundo, de tu actitud
                frente a lo nuevo y de cómo te perciben al conocerte por primera
                vez...
              </p>
            </article>
            <article className="ca-blog-card">
              <div className="ca-blog-tag">Emociones</div>
              <div className="ca-blog-title">
                Luna y energía emocional: sostenerse en procesos intensos
              </div>
              <p>
                La Luna en tu carta muestra necesidades profundas, formas de buscar
                contención y aquello que te ayuda a sentirte en casa, incluso en
                medio del cambio...
              </p>
            </article>
            <article className="ca-blog-card">
              <div className="ca-blog-tag">Inversiones</div>
              <div className="ca-blog-title">
                Astrología y dinero: ciclos de expansión y cautela
              </div>
              <p>
                Leer los ciclos de expansión y contracción no reemplaza el análisis
                financiero, pero puede sumar otra capa de conciencia a tus
                decisiones...
              </p>
            </article>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="ca-section">
          <h2 className="ca-section-title">Reservar una sesión</h2>
          <p className="ca-section-subtitle">
            Escribí para coordinar día y horario. Podés pagar por transferencia,
            Mercado Pago o el medio que definan.
          </p>

          <div className="ca-contact-card">
            <div>
              <div className="ca-contact-row">
                <div className="ca-contact-label">WhatsApp</div>
                <div className="ca-contact-value">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                    Enviar mensaje por WhatsApp
                  </a>
                </div>
              </div>
              <div className="ca-contact-row">
                <div className="ca-contact-label">Correo</div>
                <div className="ca-contact-value">
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </div>
              {CALENDAR_LINK && (
                <div className="ca-contact-row">
                  <div className="ca-contact-label">Agenda</div>
                  <div className="ca-contact-value">
                    <a href={CALENDAR_LINK} target="_blank" rel="noreferrer">
                      Ver disponibilidad en calendario
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div>
              <div className="ca-contact-highlight">
                ✦ En el mensaje, contá qué tipo de lectura querés (carta natal,
                revolución solar, compatibilidad o inversiones) y tu disponibilidad
                horaria. Te respondemos con las fechas y medios de pago.
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="ca-footer">
          <div>© {new Date().getFullYear()} Conciencia Astrológica.</div>
          <div>Desarrollado con ♥ por LTELC.</div>
        </footer>
      </main>

      <style jsx global>{`
        .link-btn {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          cursor: pointer;
          color: inherit;
        }
      `}</style>
    </>
  );
}
