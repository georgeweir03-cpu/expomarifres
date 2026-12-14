import { useLayoutEffect, useRef } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words, Wave } from '../ui.jsx';
import { HubspotForm } from './HubspotForm.jsx';
// Se configuran en Vercel (Settings → Environment Variables) o en un archivo .env local
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';
const WA = import.meta.env.VITE_CONTACT_WHATSAPP || '';
const waUrl = 'https://wa.me/' + WA.replace(/\D/g, '');
// Formulario nativo de HubSpot (CRM) que reemplaza al formulario propio.
const HUBSPOT_PORTAL_ID = '52453901';
const HUBSPOT_FORM_ID = '902687f0-18ab-4aa6-8ee6-09cb05304572';
const HUBSPOT_REGION = 'na1';
export function Contact() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.ct-in', { y: 26, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: r.current, start: 'top 70%', once: true } });
      gsap.from('.hbspt-wrap', { y: 18, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.hbspt-wrap', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="contacto" className="sec-cta" ref={r}>
      <Wave fill="var(--orange)" pos="top" />
      <div className="sec-reveal">
      <div className="wrap ct">
        <div className="ct-msg">
          <div className="ct-h2w"><h2><Words es="Conecte su negocio con productos pesqueros ecuatorianos" en="Connect your business with Ecuadorian fishery products" /></h2></div>
          <p className="intro ct-in"><T es="Si representa a una empresa importadora o distribuidora interesada en camarón congelado u otros productos pesqueros, comparta sus requerimientos y permita que evaluemos su solicitud." en="If you represent an importing or distribution company interested in frozen shrimp or other fishery products, share your requirements and let us evaluate your request." /></p>
          <dl className="det ct-in">
            {EMAIL && <div><dt><T es="Correo:" en="Email:" /></dt><dd><a href={'mailto:' + EMAIL}>{EMAIL}</a></dd></div>}
            {WA && <div><dt>WhatsApp:</dt><dd><a href={waUrl} target="_blank" rel="noopener noreferrer">{WA}</a></dd></div>}
            <div><dt><T es="Ubicación:" en="Location:" /></dt><dd>Guayaquil, Guayas, Ecuador</dd></div>
          </dl>
        </div>
        <HubspotForm portalId={HUBSPOT_PORTAL_ID} formId={HUBSPOT_FORM_ID} region={HUBSPOT_REGION} />
      </div>
      </div>
      <Wave fill="var(--orange)" pos="bottom" />
    </section>
  );
}
export function Footer() {
  const r = useRef();
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from(r.current, { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: r.current, start: 'top 95%', once: true } });
      gsap.from('.fn a', { y: 10, opacity: 0, duration: 0.6, stagger: 0.04, delay: 0.15, ease: 'power3.out', scrollTrigger: { trigger: r.current, start: 'top 95%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <footer ref={r}>
      <div className="wrap">
        <div className="top">
          <div><b>EXPOMARIFRES S.A.</b><br />Mariscos Frescos · Guayaquil, Guayas, Ecuador</div>
          <nav className="fn" aria-label="Pie">
            <a href="/#compradores"><T es="Para compradores" en="For buyers" /></a><a href="/#nosotros"><T es="Nosotros" en="About us" /></a>
            <a href="/#productos"><T es="Productos" en="Products" /></a><a href="/#empresa"><T es="Nuestra historia" en="Our history" /></a>
            <a href="/webinar.html">Webinar</a>
            <a href="/#contacto"><T es="Contacto" en="Contact" /></a>
          </nav>
        </div>
        <div className="bot"><span>© {new Date().getFullYear()} EXPOMARIFRES S.A.</span><span><T es="Comercio mayorista de camarón y productos pesqueros" en="Wholesale trade of shrimp and fishery products" /></span></div>
      </div>
    </footer>
  );
}
export const WhatsAppFab = () => (WA ? <a className="wa-fab on" href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a> : null);
