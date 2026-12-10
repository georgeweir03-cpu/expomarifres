import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Solo se describe lo que está documentado: camarón congelado y actividad en productos pesqueros.
const ITEMS = [
  { img: '/img/plant-arrival.webp', alt: ['Camarón recién llegado a planta, antes de su recepción', 'Shrimp freshly arrived at the plant, before intake'],
    h: ['Arribo a planta', 'Arrival at the plant'],
    p: ['El camarón ingresa a nuestras instalaciones y da inicio a la recepción de la materia prima, previo a los procesos de planta.', 'Shrimp enters our facility and begins the raw-material intake process, ahead of plant operations.'],
    cap: ['Camarón recién llegado a planta, al inicio de la recepción de materia prima.', 'Shrimp freshly arrived at the plant, at the start of raw-material intake.'] },
  { img: '/img/plant-work.webp', alt: ['Procesos de lavado y clasificación del camarón en planta', 'Shrimp washing and grading process at the plant'],
    h: ['Trabajo en planta', 'Plant work'],
    p: ['El camarón pasa por procesos de lavado, clasificación y control antes de su empaque, según las operaciones realizadas en planta.', 'Shrimp goes through washing, grading and quality checks before packing, as part of our plant operations.'],
    cap: ['Procesos de lavado y clasificación del camarón en planta.', 'Shrimp washing and grading process at the plant.'] },
  { img: '/img/frozen-shrimp.webp', alt: ['Camarón congelado preparado para comercialización mayorista', 'Frozen shrimp prepared for wholesale trade'],
    h: ['Camarón congelado', 'Frozen shrimp'],
    p: ['Nuestra línea comercial principal, orientada a compradores mayoristas e importadores que requieren camarón congelado en volúmenes comerciales y bajo cadena de frío.', 'Our main commercial line, geared to wholesale buyers and importers who require frozen shrimp in commercial volumes and under cold-chain control.'],
    cap: ['Camarón congelado preparado para comercialización mayorista.', 'Frozen shrimp prepared for wholesale trade.'] },
  { img: '/img/other-seafood.webp', alt: ['Variedad de productos pesqueros de origen ecuatoriano', 'A variety of fishery products of Ecuadorian origin'],
    h: ['Otros productos pesqueros', 'Other fishery products'],
    p: ['Nuestra actividad comercial también comprende otros productos pesqueros. Consulte las opciones y disponibilidad para su mercado.', 'Our commercial activity also includes other fishery products. Ask about options and availability for your market.'],
    cap: ['Variedad de productos pesqueros de origen ecuatoriano.', 'A variety of fishery products of Ecuadorian origin.'] },
];

export default function Products() {
  const r = useRef();
  const stage = useRef();
  const first = useRef(true);
  const [k, setK] = useState(0);
  const { l } = useLang();
  const i = l === 'en' ? 1 : 0;

  // Entrada de la sección (titular, filas y foto)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.pl', { xPercent: 6, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.pl-list', start: 'top 82%', once: true } });
      gsap.from('.pl-line', { scaleX: 0, transformOrigin: 'left', duration: 1.1, stagger: 0.12, ease: 'power3.inOut', scrollTrigger: { trigger: '.pl-list', start: 'top 82%', once: true } });
      gsap.fromTo('.stage', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '.stage', start: 'top 85%', once: true } });
      gsap.fromTo('.stage .on img', { scale: 1.22 }, { scale: 1, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '.stage', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);

  // Cambio de producto: la nueva foto entra con un barrido lateral
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.stage .on', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.8, ease: 'power3.inOut' });
      gsap.fromTo('.stage .on img', { scale: 1.2 }, { scale: 1, duration: 1.1, ease: 'power2.out' });
    }, stage);
    return () => ctx.revert();
  }, [k]);

  return (
    <section id="productos" ref={r}>
      <div className="wrap pr">
        <div className="pr-head rv">
          <h2><Words es="Camarón y productos pesqueros para compradores mayoristas." en="Shrimp and fishery products for wholesale buyers." /></h2>
          <p className="intro"><T es="Líneas comerciales para importadores y distribuidores de origen ecuatoriano. Elija una categoría y consulte la disponibilidad." en="Commercial lines for importers and distributors of Ecuadorian origin. Choose a category and ask about availability." /></p>
        </div>
        <div className="pr-body">
          <ul className="pl-list">
            {ITEMS.map((it, n) => (
              <li key={n}>
                <i className="pl-line" aria-hidden="true" />
                <button type="button" className={'pl' + (k === n ? ' on' : '')} aria-pressed={k === n}
                  onClick={() => setK(n)} onMouseEnter={() => setK(n)} onFocus={() => setK(n)}>
                  <h3>{it.h[i]}</h3>
                  <p>{it.p[i]}</p>
                </button>
              </li>
            ))}
            <li><i className="pl-line" aria-hidden="true" /><a className="more" href="#contacto"><T es="Solicitar información comercial" en="Request commercial information" /><span className="ar" aria-hidden="true">→</span></a></li>
          </ul>
          <figure className="pr-fig">
            <div className="stage" ref={stage}>
              {ITEMS.map((it, n) => (
                <div key={n} className={'st' + (k === n ? ' on' : '')} aria-hidden={k !== n}>
                  <img src={it.img} alt={it.alt[i]} loading="lazy" decoding="async" width="1000" height="750" />
                </div>
              ))}
            </div>
            <figcaption aria-live="polite">{ITEMS[k].cap[i]}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
