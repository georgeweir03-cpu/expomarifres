import { T, useLang } from '../lang.jsx';
import { Words, Wave } from '../ui.jsx';

// Mensaje de posicionamiento: aliado comercial, no solo proveedor. Sin cifras ni testimonios.
export default function Guide() {
  const { l } = useLang();
  return (
    <section id="aliado" className="sec-teal gd">
      <Wave fill="var(--teal)" pos="top" />
      <div className="sec-reveal">
      <div className="wrap gd-grid">
        <div className="gd-msg">
          <h2><Words es="Un aliado comercial para sus operaciones de importación." en="A trade partner for your import operations." /></h2>
          <p className="intro rv"><T es="Construimos relaciones comerciales basadas en la confianza y la comunicación, enfocadas en la comercialización mayorista de camarón y productos pesqueros para importadores y distribuidores interesados en origen ecuatoriano." en="We build commercial relationships based on trust and communication, focused on the wholesale trade of shrimp and fishery products for importers and distributors interested in Ecuadorian origin." /></p>
          <a className="btn btn-pri gd-cta" href="#contacto"><T es="Establezca contacto comercial" en="Get in touch" /></a>
        </div>
        <figure className="gd-photo frm">
          <img src="/img/compromiso.webp" alt={l === 'en' ? 'Logistics and commercial operations linked to international trade' : 'Operaciones logísticas y comerciales vinculadas al comercio internacional'} width="1100" height="823" loading="lazy" decoding="async" />
          <i className="tl" aria-hidden="true" /><i className="br" aria-hidden="true" />
        </figure>
      </div>
      </div>
      <Wave fill="var(--teal)" pos="bottom" />
    </section>
  );
}
