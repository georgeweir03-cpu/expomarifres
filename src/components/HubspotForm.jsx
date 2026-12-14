import { useEffect } from 'react';

// Carga el embed oficial de HubSpot (js.hsforms.net/forms/embed) una sola vez,
// incluso si este componente se vuelve a montar (p. ej. React StrictMode en desarrollo).
const scriptPromises = {};

function loadHubspotEmbed(portalId) {
  const src = `https://js.hsforms.net/forms/embed/${portalId}.js`;
  if (!scriptPromises[src]) {
    scriptPromises[src] = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.getAttribute('data-hs-loaded') === 'true') { resolve(); return; }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('hubspot-embed-error')), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.addEventListener('load', () => { script.setAttribute('data-hs-loaded', 'true'); resolve(); }, { once: true });
      script.addEventListener('error', () => reject(new Error('hubspot-embed-error')), { once: true });
      document.body.appendChild(script);
    });
  }
  return scriptPromises[src];
}

// Formulario nativo de HubSpot (CRM): el div con data-form-id es detectado y
// renderizado automáticamente por el script embed de HubSpot al cargar.
// El contenedor ".hbspt-wrap" define el aspecto de tarjeta (fondo, radio, relleno)
// y las variables --hsf-* (ver styles.css) heredan los tokens de marca de EXPOMARIFRES
// al formulario, sin tocar su validación ni su conexión nativa con el CRM.
export function HubspotForm({ portalId, formId, region = 'na1' }) {
  useEffect(() => {
    loadHubspotEmbed(portalId).catch(() => {});
  }, [portalId]);
  return (
    <div className="hbspt-wrap">
      <div className="hs-form-frame" data-region={region} data-form-id={formId} data-portal-id={portalId} />
    </div>
  );
}
