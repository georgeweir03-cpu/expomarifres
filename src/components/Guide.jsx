import { T, useLang } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Mensaje de posicionamiento: aliado comercial, no solo proveedor. Sin cifras ni testimonios.
export default function Guide() {
  const { l } = useLang();
  return (
    <section id="aliado" className="sec-dark gd">
      <div className="wrap gd-grid">
        <div className="gd-msg">
          <h2><Words es="Más que un proveedor, un aliado para tu negocio." en="More than a supplier, your business partner." /></h2>
          <p className="intro rv"><T es="Entendemos las necesidades del comercio de productos del mar. Por eso, trabajamos para construir relaciones comerciales basadas en la confianza y conectar negocios con productos ecuatorianos." en="We understand the demands of the seafood trade. That's why we focus on building trusted commercial relationships and connecting businesses with Ecuadorian seafood products." /></p>
        </div>
        <div className="gd-act rv">
          <figure className="gd-photo frm">
            <img src="/img/compromiso.webp" alt={l === 'en' ? 'Hand holding freshly caught shrimp' : 'Mano sosteniendo camarón recién capturado'} width="900" height="599" loading="lazy" decoding="async" />
            <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
          </figure>
          <i className="gd-rule" aria-hidden="true" />
          <a className="btn btn-pri gd-cta" href="#contacto"><T es="Trabajemos juntos" en="Let's work together" /><Arrow /></a>
        </div>
      </div>
    </section>
  );
}
