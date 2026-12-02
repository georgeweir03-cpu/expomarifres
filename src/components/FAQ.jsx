import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Respuestas basadas únicamente en información existente de la empresa (ver About.jsx y Process.jsx).
// No se inventan certificaciones, capacidad de producción, pedidos mínimos ni plazos de entrega.
const FAQ = [
  [
    ['¿Qué productos comercializa EXPOMARIFRES?', 'What products does EXPOMARIFRES commercialize?'],
    ['Comercializamos camarón congelado como nuestra línea principal, dentro de nuestra actividad registrada de comercio al por mayor de camarón y productos pesqueros. Escríbenos tu consulta y te confirmamos la disponibilidad.',
     'We commercialize frozen shrimp as our main line, as part of our registered activity in the wholesale trade of shrimp and fishery products. Write to us with your inquiry and we will confirm availability.'],
  ],
  [
    ['¿EXPOMARIFRES trabaja con clientes internacionales?', 'Does EXPOMARIFRES work with international customers?'],
    ['Sí. Nuestro enfoque es el comercio internacional entre empresas: vendemos en volúmenes comerciales a importadores y distribuidores, no al consumidor final.',
     'Yes. Our focus is international business-to-business trade: we sell in commercial volumes to importers and distributors, not to individual consumers.'],
  ],
  [
    ['¿Puedo solicitar volúmenes comerciales de camarón congelado?', 'Can I request commercial volumes of frozen shrimp?'],
    ['Sí, puedes solicitarnos camarón congelado en volúmenes comerciales. Cuéntanos la cantidad y el destino que necesitas y te respondemos con la información correspondiente.',
     'Yes, you can request frozen shrimp in commercial volumes. Tell us the quantity and destination you need, and we will reply with the corresponding information.'],
  ],
  [
    ['¿Cómo puedo solicitar una cotización?', 'How can I request a quotation?'],
    ['Completa el formulario de contacto o escríbenos por WhatsApp indicando el producto y el volumen que necesitas. Te respondemos directamente con una cotización.',
     'Fill out the contact form or write to us on WhatsApp, indicating the product and volume you need. We will reply directly with a quote.'],
  ],
  [
    ['¿Cómo puedo establecer una relación comercial con EXPOMARIFRES?', 'How can I establish a business relationship with EXPOMARIFRES?'],
    ['Escríbenos contándonos sobre tu negocio y lo que buscas. A partir de tu primera consulta, revisamos la información y construimos la relación comercial paso a paso, con trato directo y claridad en cada cotización.',
     'Write to us about your business and what you are looking for. From your first inquiry, we review the details and build the business relationship step by step, with direct dealings and clarity in every quote.'],
  ],
];

export default function FAQPage() {
  const r = useRef();
  const [open, setOpen] = useState(0);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(r);
    mm.add(NO_REDUCE, () => {
      gsap.from('.faq-item', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.faq-list', start: 'top 85%', once: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="preguntas" ref={r}>
      <div className="wrap faq-grid">
        <div className="faq-head">
          <div className="faq-h2w"><h2><Words es="Preguntas frecuentes" en="Frequently asked questions" /></h2></div>
          <p className="intro rv"><T es="Resolvemos las dudas más comunes sobre nuestros productos y la forma de trabajar con nosotros." en="We answer the most common questions about our products and how to work with us." /></p>
        </div>
        <ul className="faq-list">
          {FAQ.map(([q, a], n) => {
            const isOpen = open === n;
            return (
              <li className="faq-item" key={n}>
                <h3>
                  <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={`faq-a-${n}`} id={`faq-q-${n}`}
                    onClick={() => setOpen(isOpen ? -1 : n)}>
                    <span><T es={q[0]} en={q[1]} /></span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${n}`} role="region" aria-labelledby={`faq-q-${n}`}
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="faq-a-in"><p><T es={a[0]} en={a[1]} /></p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
