import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T, useLang } from '../lang.jsx';
import { Words, Arrow, Wave } from '../ui.jsx';
import { PRODUCT_OPTIONS } from '../data.js';
// Se configuran en Vercel (Settings → Environment Variables) o en un archivo .env local
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';
const WA = import.meta.env.VITE_CONTACT_WHATSAPP || '';
const waUrl = 'https://wa.me/' + WA.replace(/\D/g, '');
const MSG = {
  es: { missing: 'El envío por correo aún no está configurado. Inténtelo de nuevo más tarde.', need: 'Complete los campos requeridos con un correo válido para enviar su consulta.', ok: 'Abriendo su programa de correo…', subject: 'Consulta comercial desde la web' },
  en: { missing: 'Email sending is not set up yet. Please try again later.', need: 'Please fill in the required fields with a valid email to send your inquiry.', ok: 'Opening your email app…', subject: 'Commercial inquiry from the website' },
};
export function Contact() {
  const r = useRef();
  const { l } = useLang();
  const [st, setSt] = useState(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.ct-in', { y: 26, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: r.current, start: 'top 70%', once: true } });
      gsap.from('.form > div', { y: 18, opacity: 0, duration: 0.7, stagger: 0.07, delay: 0.2, ease: 'power3.out', scrollTrigger: { trigger: '.form', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = {
      name: f.name.value.trim(), company: f.company.value.trim(), email: f.email.value.trim(),
      country: f.country.value.trim(), product: f.product.value, message: f.message.value.trim(),
    };
    const bad = !d.name ? f.name
      : !d.company ? f.company
      : (!d.email || !f.email.checkValidity()) ? f.email
      : !d.country ? f.country
      : !d.product ? f.product
      : !d.message ? f.message
      : null;
    if (bad) { setSt({ k: 'need', err: true }); bad.focus(); return; }
    if (!EMAIL) { setSt({ k: 'missing', err: true }); return; }
    setSt({ k: 'ok' });
    const productLabel = d.product === '__other__' ? (l === 'en' ? "I don't know yet / I'd like advice" : 'Aún no lo sé / quiero asesoría') : d.product;
    const body = `Nombre / Name: ${d.name}\nEmpresa / Company: ${d.company}\nEmail: ${d.email}\nPaís / Country: ${d.country}\nProducto de interés / Product of interest: ${productLabel}\n\n${d.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(MSG[l].subject)}&body=${encodeURIComponent(body)}`;
  };
  const i = l === 'en' ? 1 : 0;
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
        <form className="form" noValidate onSubmit={submit}>
          <div className="fr2">
            <div><label htmlFor="n"><T es="Nombre" en="Name" /></label><input id="n" name="name" type="text" autoComplete="name" placeholder={l === 'en' ? 'Enter your full name' : 'Ingrese su nombre completo'} required /></div>
            <div><label htmlFor="co"><T es="Empresa" en="Company" /></label><input id="co" name="company" type="text" autoComplete="organization" placeholder={l === 'en' ? 'Your company name' : 'Nombre de su empresa'} required /></div>
          </div>
          <div className="fr2">
            <div><label htmlFor="c"><T es="Correo electrónico" en="Email" /></label><input id="c" name="email" type="email" autoComplete="email" placeholder={l === 'en' ? 'Your corporate email' : 'Su correo corporativo'} required /></div>
            <div><label htmlFor="pa"><T es="País" en="Country" /></label><input id="pa" name="country" type="text" autoComplete="country-name" placeholder={l === 'en' ? 'Select your country' : 'Seleccione su país'} required /></div>
          </div>
          <div>
            <label htmlFor="pr"><T es="Producto de interés" en="Product of interest" /></label>
            <select id="pr" name="product" defaultValue="" required>
              <option value="" disabled><T es="Seleccione el producto que desea consultar" en="Select the product you'd like to ask about" /></option>
              {PRODUCT_OPTIONS.map((o, n) => <option key={n} value={n === PRODUCT_OPTIONS.length - 1 ? '__other__' : o[i]}>{o[i]}</option>)}
            </select>
          </div>
          <div><label htmlFor="m"><T es="Volumen y detalles de su solicitud" en="Volume and details of your request" /></label><textarea id="m" name="message" placeholder={l === 'en' ? 'Describe the volume required and the details of your order' : 'Describa el volumen requerido y las características de su pedido'} required /></div>
          <div><button className="btn btn-dark" type="submit"><T es="Enviar solicitud" en="Send request" /><Arrow /></button></div>
          <p id="status" role="status" aria-live="polite" className={st?.err ? 'err' : ''}>{st ? MSG[l][st.k] : ''}</p>
        </form>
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
