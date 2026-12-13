import { useLang } from './lang.jsx';
// Titular dividido en palabras (cada una se anima al entrar). La clave incluye el idioma
// para que, al cambiarlo, React cree palabras nuevas ya visibles.
export const Words = ({ es, en }) => {
  const { l } = useLang();
  return (l === 'en' ? en : es).split(' ').map((w, i) => (
    <span className="wm" key={l + i}><span className="hw">{w}</span></span>
  ));
};
// Botón con flecha
export const Arrow = () => <span className="ar" aria-hidden="true">→</span>;

// Divisor en forma de ola: rompe el borde recto entre bloques de color sólido
// con un gesto costero, propio de una exportadora de productos del mar.
// Dos trazados espejados (en vez de un transform CSS) para que el relleno conecte
// siempre con la sección: "top" conecta por abajo del propio SVG, "bottom" por arriba.
const WAVE_D = {
  top: 'M0,34 C170,78 330,4 520,30 C710,56 860,10 1040,28 C1220,46 1320,66 1440,42 L1440,110 L0,110 Z',
  bottom: 'M0,76 C170,32 330,106 520,80 C710,54 860,100 1040,82 C1220,64 1320,44 1440,68 L1440,0 L0,0 Z',
};
export const Wave = ({ fill, pos = 'top' }) => (
  <svg className={'wave wave-' + pos} viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path style={{ fill }} d={WAVE_D[pos]} />
  </svg>
);
