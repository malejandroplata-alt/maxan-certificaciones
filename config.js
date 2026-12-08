/* =========================================================
   CONFIGURACIÓN DE LA EMPRESA – MAXAN Certificaciones
   ========================================================= */
window.EMPRESA = {
  nombre: 'MAXAN Certificaciones',
  razonSocial: 'MAXAN Certificaciones, S.A. de C.V.',   // el pie de página no agrega punto final
  logo: '/logo.png',                 // logo MAXAN Certificaciones
  colorPrincipal: '#1c680c',         // verde oscuro del logo MAXAN
  colorAcento: '#6fb52c',            // verde claro del logo MAXAN
  sitioWeb: '/',                     // si MAXAN tiene página web, pon aquí su dirección

  // App web de Apps Script (ya publicada y revisada)
  api: 'https://script.google.com/macros/s/AKfycby2Yzrsg8C02OQ8r_CU5bBK5lMU3NyD1_POdnhFSZ0Kkpy7OiHGurPooSMxEjBr3j5_/exec',

  menu: [
    { texto: 'Verificar certificado', url: '/' },
    { texto: 'WhatsApp', url: 'https://wa.me/527225316290' },
    { texto: 'Contacto', url: 'mailto:informes@maxan.com.mx' }
  ],

  contacto: {
    direccion: 'Ex Hacienda Barbabosa 100-A, Col. San Miguel Zinacantepec, C.P. 51357, Estado de México',
    telefono: '+52 722 531 6290',
    whatsapp: '527225316290',
    email: 'informes@maxan.com.mx'
  },
  avisoPrivacidad: '/aviso-privacidad.html',

  redes: {                            // agrega las que tenga MAXAN
    facebook: '', linkedin: '', instagram: '', youtube: ''
  }
};
