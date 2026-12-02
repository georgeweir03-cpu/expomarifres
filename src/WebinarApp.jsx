import { useLayoutEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { gsap, ScrollTrigger, NO_REDUCE } from './motion.js';
import { LangProvider, T, useLang } from './lang.jsx';
import { Words, Arrow } from './ui.jsx';
import { Footer, WhatsAppFab } from './components/Contact.jsx';

// Deja aquí el ID del video de YouTube cuando esté disponible (la parte final de la URL, ej. "dQw4w9WgXcQ").
// Mientras esté vacío, se muestra una tarjeta "Próximamente" en su lugar.
const VIDEOS = [
  { youtubeId: '', es: 'Webinar 1 · próximamente', en: 'Webinar 1 · coming soon' },
  { youtubeId: '', es: 'Webinar 2 · próximamente', en: 'Webinar 2 · coming soon' },
  { youtubeId: '', es: 'Webinar 3 · próximamente', en: 'Webinar 3 · coming soon' },
];

function MiniHeader() {
  const { l, setL } = useLang();
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="/" aria-label="EXPOMARIFRES – Mariscos Frescos"><img src="/img/logo.png" alt="EXPOMARIFRES – Mariscos Frescos" width="99" height="80" /></a>
        <nav aria-label="Principal">
          <a className="l" href="/"><T es="Inicio" en="Home" /></a>
          <a className="l on" href="/webinar.html">Webinar</a>
          <div className="lang" role="group" aria-label="Idioma / Language">
            {['es', 'en'].map((x) => <button key={x} type="button" aria-pressed={l === x} onClick={() => setL(x)}>{x.toUpperCase()}</button>)}
          </div>
          <a className="btn btn-pri" href="/#contacto"><T es="Contacto" en="Contact" /></a>
        </nav>
      </div>
    </header>
  );
}

const SUBJ = { es: 'Suscripción a webinars', en: 'Webinar subscription' };
const MSG = {
  es: { missing: 'El envío por correo aún no está configurado. Intenta de nuevo más tarde.', need: 'Completa tu nombre y un correo válido.', ok: 'Abriendo tu programa de correo…' },
  en: { missing: 'Email sending is not set up yet. Please try again later.', need: 'Please fill in your name and a valid email.', ok: 'Opening your email app…' },
};
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';

function WebinarPage() {
  const r = useRef();
  const { l } = useLang();
  const [st, setSt] = useState(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.set('h1 .hw, h2 .hw', { yPercent: 112 });
      ScrollTrigger.batch('h1 .hw, h2 .hw', { start: 'top 92%', once: true,
        onEnter: (b) => gsap.to(b, { yPercent: 0, duration: 0.95, stagger: 0.05, ease: 'power3.out', overwrite: true }) });
      gsap.set('.rv', { opacity: 0, y: 20 });
      ScrollTrigger.batch('.rv', { start: 'top 90%', once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', overwrite: true }) });
      gsap.from('.wb-vid', { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.wb-vids', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.name.value.trim(), email = f.email.value.trim();
    if (!name || !email || !f.email.checkValidity()) { setSt({ k: 'need', err: true }); (!name ? f.name : f.email).focus(); return; }
    if (!EMAIL) { setSt({ k: 'missing', err: true }); return; }
    setSt({ k: 'ok' });
    const body = `Nombre / Name: ${name}\nEmail: ${email}\n\n${l === 'en' ? 'Please notify me about upcoming webinars.' : 'Deseo recibir aviso de los próximos webinars.'}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJ[l])}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div ref={r}>
      <MiniHeader />
      <main>
        <section className="sec-dark wb-hero">
          <div className="wrap">
            <h1><Words es="Aprende junto a nosotros" en="Learn together with us" /></h1>
            <p className="intro rv"><T
              es="Conoce más sobre EXPOMARIFRES y el comercio internacional de camarón y productos del mar: seminarios web pensados para importadores, distribuidores y quienes quieren entender mejor este negocio."
              en="Get to know EXPOMARIFRES and the international shrimp and seafood trade better: webinars designed for importers, distributors and anyone who wants to understand this business." /></p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2><Words es="Nuestros webinars" en="Our webinars" /></h2>
            <p className="intro rv"><T es="Aquí iremos publicando las grabaciones de nuestros próximos webinars." en="We will publish the recordings of our upcoming webinars here." /></p>
            <div className="wb-vids">
              {VIDEOS.map((v, n) => (
                <figure className="wb-vid" key={n}>
                  {v.youtubeId
                    ? <iframe src={`https://www.youtube.com/embed/${v.youtubeId}`} title={l === 'en' ? v.en : v.es}
                        loading="lazy" allowFullScreen />
                    : <div className="wb-placeholder" aria-hidden="true"><span className="wb-play">▶</span></div>}
                  <figcaption><T es={v.es} en={v.en} /></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="sec-sand">
          <div className="wrap wb-sub">
            <div>
              <h2><Words es="Entérate de nuestros próximos webinars" en="Stay updated on our upcoming webinars" /></h2>
              <p className="intro rv"><T es="Déjanos tu nombre y correo y te avisamos cuando programemos el próximo." en="Leave us your name and email and we'll let you know when we schedule the next one." /></p>
            </div>
            <form className="form" noValidate onSubmit={submit}>
              <div><label htmlFor="wn"><T es="Nombre" en="Name" /></label><input id="wn" name="name" type="text" autoComplete="name" required /></div>
              <div><label htmlFor="we"><T es="Tu correo" en="Your email" /></label><input id="we" name="email" type="email" autoComplete="email" required /></div>
              <div><button className="btn btn-dark" type="submit"><T es="Avísame" en="Notify me" /><Arrow /></button></div>
              <p id="status" role="status" aria-live="polite" className={st?.err ? 'err' : ''}>{st ? MSG[l][st.k] : ''}</p>
            </form>
          </div>
        </section>
      </main>
      <Footer /><WhatsAppFab />
      <Analytics />
    </div>
  );
}

export default function WebinarApp() {
  return <LangProvider><WebinarPage /></LangProvider>;
}
