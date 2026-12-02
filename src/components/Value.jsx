import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Propuesta de valor: de Ecuador a mercados internacionales, en tres elementos.
const VALUE = [
  [['Origen ecuatoriano', 'Ecuadorian Origin'], ['Productos del mar provenientes de Ecuador.', 'Seafood products from Ecuador.']],
  [['Volúmenes comerciales', 'Commercial Volumes'], ['Camarones congelados para negocios y distribuidores.', 'Frozen shrimp supply for businesses and distributors.']],
  [['Alcance internacional', 'International Reach'], ['Conectamos productos ecuatorianos con oportunidades en mercados internacionales.', 'Connecting Ecuadorian products with opportunities in global markets.']],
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
          <p className="eyebrow rv"><T es="Nuestra propuesta" en="Our approach" /></p>
          <h2><Words es="Productos del mar ecuatorianos que conectan negocios con oportunidades." en="Ecuadorian seafood connecting businesses with opportunities." /></h2>
          <p className="intro rv"><T es="Desde Ecuador hacia mercados internacionales, EXPOMARIFRES conecta negocios con camarones congelados y productos del mar para su comercialización y distribución." en="From Ecuador to international markets, EXPOMARIFRES connects businesses with frozen shrimp and seafood products for commercial distribution." /></p>
          <ul className="vp-list">
            {VALUE.map(([h, p], n) => (
              <li className="vp-item" key={h[0]}>
                <i className="vp-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</i>
                <div><h3><T es={h[0]} en={h[1]} /></h3><p><T es={p[0]} en={p[1]} /></p></div>
              </li>
            ))}
          </ul>
          <p className="vp-note rv">
            <b><T es="Más de 15 años de trayectoria comercial." en="Over 15 years of commercial experience." /></b>
            {' '}<span>Guayaquil, Ecuador · <T es="Desde 2008" en="Since 2008" /></span>
          </p>
        </div>
        <figure className="vp-fig">
          <div className="vp-photo frm">
            <img src="https://images.pexels.com/photos/2714384/pexels-photo-2714384.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Camarón congelado de exportación presentado sobre hielo" width="1000" height="750" loading="lazy" decoding="async" />
            <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
          </div>
          <figcaption><T es="Camarón congelado, listo para exportación." en="Frozen shrimp, ready for export." /></figcaption>
        </figure>
      </div>
    </section>
  );
}
