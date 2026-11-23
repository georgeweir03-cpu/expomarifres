// Destinos que se muestran en la cinta. Un solo lugar para editarlos.
export const DEST = [
  ['Guatemala', 'Guatemala'],
  ['Perú', 'Peru'],
  ['Francia', 'France'],
  ['Brasil', 'Brazil'],
  ['Colombia', 'Colombia'],
];
// Opciones del campo "Producto de interés" del formulario de contacto.
export const PRODUCT_OPTIONS = [
  ['Camarón congelado', 'Frozen shrimp'],
  ['Otros productos pesqueros', 'Other fishery products'],
  ['Aún no lo sé / quiero asesoría', "I don't know yet / I'd like advice"],
];

export const yearsSince2008 = () => {
  const n = new Date();
  return n.getFullYear() - 2008 - (n < new Date(n.getFullYear(), 2, 12) ? 1 : 0);
};
