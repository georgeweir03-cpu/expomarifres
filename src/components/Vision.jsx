import { T } from '../lang.jsx';
import { Words, Arrow } from '../ui.jsx';

// Mensaje institucional: aspiración y forma de trabajo, sin cifras, clientes ni testimonios.
export default function Vision() {
  return (
    <section id="vision" className="sec-azure vis">
      <div className="wrap vis-in">
        <p className="eyebrow rv"><T es="Nuestra visión" en="Our vision" /></p>
        <h2><Words es="Ser un proveedor confiable para el comercio internacional de productos pesqueros." en="To be a reliable supplier for the international fishery products trade." /></h2>
        <p className="intro rv"><T es="Buscamos consolidar relaciones comerciales duraderas mediante una comunicación transparente, atención directa y conocimiento de las necesidades de cada comprador." en="We aim to build lasting business relationships through transparent communication, direct service and a clear understanding of each buyer's needs." /></p>
        <p className="vis-foot rv"><T es="Desde Guayaquil, Ecuador, desarrollamos nuestra actividad de comercio mayorista de camarón y productos pesqueros, con orientación hacia importadores y distribuidores de diferentes mercados." en="From Guayaquil, Ecuador, we carry out our wholesale trade in shrimp and fishery products, geared to importers and distributors in different markets." /></p>
        <a className="btn btn-line vis-cta rv" href="#empresa"><T es="Conozca nuestra empresa" en="About our company" /><Arrow /></a>
      </div>
    </section>
  );
}
