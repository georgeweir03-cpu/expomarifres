import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

export default function Hero() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      // Entrada: una cortina sube y descubre la foto mientras esta se asienta; luego titular, texto y botones
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero-veil', { scaleY: 1 }, { scaleY: 0, duration: 1.1, ease: 'power3.inOut' }, 0)
        .from('.hero-fig img', { scale: 1.16, duration: 2.4, ease: 'power2.out' }, 0)
        .from('.hero .hw', { yPercent: 115, duration: 0.95, stagger: 0.055 }, 0.4)
        .from('.hero .hf', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.9)
        .from('.hero-facts > div', { y: 16, opacity: 0, duration: 0.7, stagger: 0.1 }, 1.2);
      // Scroll: la foto se desplaza más lento que la página (parallax sutil)
      gsap.to('.hero-fig img', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="hero" id="top" ref={r} aria-labelledby="h1">
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-grid">
        <figure className="hero-fig" aria-hidden="true">
          <picture>
            <source media="(max-width: 700px)" srcSet="/img/hero-wide.webp" />
            <source media="(max-width: 1200px)" srcSet="/img/hero-tablet.webp" />
            <img src="/img/hero-main.webp" alt="" width="1150" height="1404" fetchPriority="high" decoding="async" />
          </picture>
          <p className="hero-geo hf" aria-hidden="true">2°11′S · 79°53′O<span>Guayaquil — Pacífico ecuatoriano</span></p>
        </figure>
        <div className="hero-content">
          <p className="eyebrow hf"><T es="Desde 2008 · Guayaquil, Ecuador" en="Since 2008 · Guayaquil, Ecuador" /></p>
          <h1 id="h1"><Words es="Camarón congelado ecuatoriano en volúmenes comerciales" en="Ecuadorian Frozen Shrimp at Commercial Scale" /></h1>
          <p className="lead hf"><T es="Camarón y productos del mar del Ecuador, con el respaldo de una empresa establecida desde 2008." en="Shrimp and seafood from Ecuador, backed by a company established since 2008." /></p>
          <div className="btns hf">
            <a className="btn btn-pri" href="#productos"><T es="Explore nuestra variedad" en="Explore our variety" /><Arrow /></a>
            <a className="btn btn-line" href="#contacto"><T es="Solicitar información comercial" en="Request commercial information" /></a>
          </div>
          <div className="hero-facts">
            <div><b><T es="Desde 2008" en="Since 2008" /></b><span><T es="Constituida en Guayaquil" en="Incorporated in Guayaquil" /></span></div>
            <div><b><T es="Comercio mayorista" en="Wholesale trade" /></b><span><T es="Camarón y productos pesqueros" en="Shrimp and fishery products" /></span></div>
            <div><b>B2B</b><span><T es="Importadores y distribuidores" en="Importers and distributors" /></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
