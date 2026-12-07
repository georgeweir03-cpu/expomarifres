import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Mensaje institucional: aspiración y forma de trabajo, sin cifras, clientes ni testimonios.
export default function Vision() {
  return (
    <section id="vision" className="sec-dark vis">
      <div className="wrap vis-in">
        <p className="eyebrow rv"><T es="Nuestra visión" en="Our vision" /></p>
        <h2><Words es="Queremos ser el proveedor con el que un importador puede contar." en="We want to be the supplier an importer can count on." /></h2>
        <p className="intro rv"><T es="Información clara, condiciones transparentes y una relación comercial pensada para el largo plazo." en="Clear information, transparent terms and a business relationship built for the long term." /></p>
        <p className="vis-foot rv"><T es="Desde Guayaquil, Ecuador, atendemos a importadores y distribuidores en distintos mercados internacionales, dentro de nuestra actividad de comercio mayorista de camarón y productos pesqueros." en="From Guayaquil, Ecuador, we serve importers and distributors in international markets, as part of our wholesale trade in shrimp and fishery products." /></p>
      </div>
    </section>
  );
}
