const empresas = [
  { sigla: 'D', color: '#000' },
  { sigla: 'Q', color: '#a39464' },
  { sigla: 'P', color: '#16808f' },
];
// Para usar un logo propio: guárdalo en public/ y añade logo: '/archivo.png'
export const empleos = Array.from({ length: 7 }, (_, i) => ({
  id: i,
  titulo: 'Auditor Junior Sevilla Septiembre 2027',
  puesto: 'Auditor Junior',
  empresa: 'Deloitte Sevilla (Híbrido)',
  etiquetas: ['Híbrido', 'Septiembre 2027'],
  modalidad: 'Híbrido',
  inicio: 'Septiembre 2027',
  duracion: '[DURACIÓN]',
  descripcion: '[Descripción del puesto]',
  requisitos: '[Requisitos del puesto]',
  ...empresas[i % 3],
}));
