import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Mensaje de posicionamiento: aliado comercial, no solo proveedor. Sin cifras ni testimonios.
export default function Guide() {
  return (
    <section id="aliado" className="sec-dark gd">
      <div className="wrap gd-in">
        <p className="eyebrow rv"><T es="Nuestro compromiso" en="Our commitment" /></p>
        <h2><Words es="Más que un proveedor, un aliado para tu negocio." en="More than a supplier, your business partner." /></h2>
        <p className="intro rv"><T es="Entendemos las necesidades del comercio de productos del mar. Por eso, trabajamos para construir relaciones comerciales basadas en la confianza y conectar negocios con productos ecuatorianos." en="We understand the demands of the seafood trade. That's why we focus on building trusted commercial relationships and connecting businesses with Ecuadorian seafood products." /></p>
        <a className="btn btn-pri gd-cta rv" href="#contacto"><T es="Trabajemos juntos" en="Let's work together" /><Arrow /></a>
      </div>
    </section>
  );
}
