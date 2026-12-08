import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, NO_REDUCE } from '../motion.js';
import { T } from '../lang.jsx';
import { Words } from '../ui.jsx';

// Respuestas basadas únicamente en información existente de la empresa (ver About.jsx y Process.jsx).
// No se inventan certificaciones, capacidad de producción, pedidos mínimos ni plazos de entrega.
const FAQ = [
  [
    ['¿Qué productos comercializa EXPOMARIFRES?', 'What products does EXPOMARIFRES commercialize?'],
    ['La empresa se especializa en la comercialización mayorista de camarón congelado y también contempla otros productos pesqueros dentro de su actividad comercial. La disponibilidad puede consultarse directamente con el equipo comercial.',
     'The company specializes in the wholesale trade of frozen shrimp and also offers other fishery products as part of its commercial activity. Availability can be checked directly with our commercial team.'],
  ],
  [
    ['¿Puedo solicitar volúmenes comerciales de camarón congelado?', 'Can I request commercial volumes of frozen shrimp?'],
    ['Sí. EXPOMARIFRES orienta su actividad comercial a importadores, distribuidores y compradores mayoristas. Puede enviar su requerimiento indicando el volumen y las características del producto para recibir información sobre disponibilidad.',
     'Yes. EXPOMARIFRES focuses its commercial activity on importers, distributors and wholesale buyers. You can send your request indicating the volume and product characteristics to receive information on availability.'],
  ],
  [
    ['¿Cómo puedo solicitar una cotización?', 'How can I request a quotation?'],
    ['Puede completar el formulario de contacto o comunicarse directamente por WhatsApp. Es recomendable especificar el producto, el volumen requerido y el país de destino para facilitar la evaluación de su solicitud.',
     'You can fill out the contact form or reach us directly on WhatsApp. We recommend specifying the product, the volume required and the destination country, to help us evaluate your request.'],
  ],
  [
    ['¿Cómo puedo establecer una relación comercial con EXPOMARIFRES?', 'How can I establish a business relationship with EXPOMARIFRES?'],
    ['Puede iniciar el contacto a través de nuestros canales comerciales. El equipo de la empresa revisará sus requerimientos y le proporcionará información sobre disponibilidad y condiciones comerciales.',
     'You can start by reaching out through our commercial channels. Our team will review your requirements and provide information on availability and commercial terms.'],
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
          <p className="intro rv"><T es="Información para compradores internacionales sobre nuestros productos, nuestra actividad comercial y el proceso de atención." en="Information for international buyers on our products, our commercial activity and our service process." /></p>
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
