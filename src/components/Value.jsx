import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Diferenciadores respaldados por los datos confirmados de la empresa (sin cifras ni clientes).
const VALUE = [
  [['Enfoque B2B', 'B2B focus'], ['Vendemos en volúmenes comerciales a importadores y distribuidores, no al consumidor final.', 'We sell in commercial volumes to importers and distributors, not individual consumers.']],
  [['Atención directa desde Guayaquil', 'Direct service from Guayaquil'], ['Trato directo con la empresa, sin intermediarios, desde nuestra sede en Guayaquil, Ecuador.', 'Direct dealings with the company, no intermediaries, from our headquarters in Guayaquil, Ecuador.']],
  [['Trayectoria desde 2008', 'Track record since 2008'], ['Constituida el 12 de marzo de 2008, con años de operación en el comercio mayorista de productos del mar.', 'Incorporated on March 12, 2008, with years of operation in the wholesale seafood trade.']],
  [['Relaciones comerciales estables', 'Stable business relationships'], ['Trabajamos en el desarrollo de mercados y en cuentas de largo plazo, con precios y condiciones claras.', 'We work on market development and long-term accounts, with clear pricing and terms.']],
];

export default function Value() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      // Foto: se descubre de derecha a izquierda (lo contrario de "Empresa", para variar la composición)
      gsap.fromTo('.vp-photo', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      gsap.fromTo('.vp-photo img', { scale: 1.26 }, { scale: 1.06, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '.vp-photo', start: 'top 82%', once: true } });
      gsap.to('.vp-photo img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.vp-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
      // Lista de diferenciadores: cada número y fila entran en cascada
      gsap.from('.vp-item', { x: -18, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.vp-list', start: 'top 82%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="nosotros" ref={r}>
      <div className="wrap vp-grid">
        <div className="vp-text">
          <h2><Words es="Productos del mar ecuatorianos. Una propuesta comercial pensada para tu negocio." en="Ecuadorian seafood. A commercial proposal built for your business." /></h2>
          <p className="intro rv"><T es="EXPOMARIFRES S.A. opera en el comercio mayorista de camarón y productos pesqueros desde Guayaquil. Trabajamos directamente con importadores y distribuidores, en volúmenes comerciales y con condiciones claras desde la primera cotización." en="EXPOMARIFRES S.A. operates in the wholesale trade of shrimp and fishery products from Guayaquil. We work directly with importers and distributors, in commercial volumes and with clear terms from the first quote." /></p>
          <ul className="vp-list">
            {VALUE.map(([h, p], n) => (
              <li className="vp-item" key={h[0]}>
                <i className="vp-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</i>
                <div><h3><T es={h[0]} en={h[1]} /></h3><p><T es={p[0]} en={p[1]} /></p></div>
              </li>
            ))}
          </ul>
        </div>
        <figure className="vp-fig">
          <div className="vp-photo"><img src="/img/tina.webp" alt="Camarón pelado en una tina de proceso" width="1000" height="750" loading="lazy" decoding="async" /></div>
          <figcaption><T es="Camarón pelado en tina de proceso." en="Peeled shrimp in a process tank." /></figcaption>
        </figure>
      </div>
    </section>
  );
}
