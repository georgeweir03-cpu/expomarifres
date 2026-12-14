import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Propuesta de valor: de Ecuador a mercados internacionales, en tres elementos (no es una secuencia, por
// lo que cada uno lleva un ícono propio en vez de un numeral 01/02/03).
const ICONS = {
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-7.4 7-12.5A7 7 0 1 0 5 8.5C5 13.6 12 21 12 21Z" /><circle cx="12" cy="8.5" r="2.4" /></svg>,
  crates: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="3.5" width="8" height="7" rx="1" /><rect x="2.5" y="13" width="8" height="7" rx="1" /><rect x="13.5" y="13" width="8" height="7" rx="1" /></svg>,
  compass: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.2 8.8 13 13l-4.2 2.2L11 11l4.2-2.2Z" /></svg>,
};
const VALUE = [
  ['pin', ['Origen ecuatoriano', 'Ecuadorian origin'], ['Productos pesqueros provenientes de Ecuador, país reconocido por su actividad acuícola y pesquera.', 'Fishery products from Ecuador, a country recognized for its aquaculture and fishing industry.']],
  ['crates', ['Volúmenes comerciales', 'Commercial volumes'], ['Oferta de camarón congelado orientada a importadores, distribuidores y compradores mayoristas.', 'Frozen shrimp supply geared to importers, distributors and wholesale buyers.']],
  ['compass', ['Proyección internacional', 'International reach'], ['Desde Guayaquil, conectamos productos ecuatorianos con oportunidades en distintos mercados.', 'From Guayaquil, we connect Ecuadorian products with opportunities in different markets.']],
];

export default function Value() {
  const r = useRef();
  const vidRef = useRef();
  const { l } = useLang();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      // Foto: se descubre de derecha a izquierda (lo contrario de "Empresa", para variar la composición)
      gsap.fromTo('.vp-photo', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      gsap.fromTo('.vp-photo img, .vp-photo video', { scale: 1.26 }, { scale: 1.06, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      // Lista de diferenciadores: cada número y fila entran en cascada
      gsap.from('.vp-item', { x: -18, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.vp-list', start: 'top 82%', once: true } });
    });
    return () => mm.revert();
  }, []);
  // El video se reproduce solo (silenciado, como exigen los navegadores) apenas entra
  // en pantalla, y se pausa al salir; los controles dejan que el visitante active el sonido.
  useLayoutEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }), { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <section id="nosotros" ref={r}>
      <div className="wrap vp-grid">
        <div className="vp-text">
          <p className="eyebrow rv"><T es="Propuesta comercial" en="Our offer" /></p>
          <h2><Words es="Productos pesqueros ecuatorianos para el comercio internacional." en="Ecuadorian fishery products for international trade." /></h2>
          <p className="intro rv"><T es="Conectamos a importadores y distribuidores con camarón congelado y otros productos pesqueros de origen ecuatoriano, mediante operaciones de comercio mayorista con orientación internacional." en="We connect importers and distributors with frozen shrimp and other fishery products of Ecuadorian origin, through wholesale trade operations with an international focus." /></p>
          <ul className="vp-list">
            {VALUE.map(([ic, h, p], n) => (
              <li className="vp-item" key={h[0]}>
                <i className="vp-n" aria-hidden="true">{ICONS[ic]}</i>
                <div><h3><T es={h[0]} en={h[1]} /></h3><p><T es={p[0]} en={p[1]} /></p></div>
              </li>
            ))}
          </ul>
          <p className="vp-note rv">
            <b><T es="Más de 18 años de trayectoria empresarial." en="Over 18 years in business." /></b>
            {' '}<span>Guayaquil, Ecuador · <T es="Desde 2008" en="Since 2008" /></span>
          </p>
        </div>
        <figure className="vp-fig">
          <div className="vp-photo has-video frm">
            <video
              ref={vidRef}
              src="/video/propuesta-comercial.mp4"
              poster="/img/propuesta-comercial-poster.webp"
              controls
              controlsList="nodownload noremoteplayback"
              onContextMenu={(e) => e.preventDefault()}
              disablePictureInPicture
              muted
              playsInline
              preload="metadata"
              aria-label={l === 'en' ? 'EXPOMARIFRES: from the plant to international trade' : 'EXPOMARIFRES: de la planta al comercio internacional'}
            />
            <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
          </div>
          <figcaption><T es="Así preparamos el camarón ecuatoriano para su comercialización internacional." en="This is how we prepare Ecuadorian shrimp for international trade." /></figcaption>
        </figure>
      </div>
    </section>
  );
}
