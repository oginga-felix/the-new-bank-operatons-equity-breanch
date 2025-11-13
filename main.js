// Initialize Lucide Icons
lucide.createIcons();

// --- Dual Language Implementation (English / Spanish) ---

let currentLang = 'en';

// All website text mapped by data-lang-key attribute
const languageData = {
  en: {
    // Meta and Nav
    meta_title: 'QuantumSecure Bank - QSP 7.0',
    nav_logo: 'QuantumSecure',
    nav_home: 'Home',
    nav_protocol: 'QSP 7.0',
    nav_technology: 'Technology',
    nav_security: 'Security',
    nav_contact: 'Contact',
    nav_login: 'Login',
    // Hero
    hero_heading_1: 'The Future of Money is',
    hero_subheading:
      'Introducing the revolutionary QuantumSecure Protocol (QSP) 7.0: the new national standard for instant, unbreachable, and intelligent financial transactions.',
    hero_cta: 'Open Your Secure Account Today',
    // Features
    features_title: 'QSP 7.0: Three Pillars of Transaction Excellence',
    pillar_speed_title: 'Unrivaled Speed',
    pillar_speed_text:
      'Experience true Real-Time Payments (RTP). Funds are settled instantly, 24/7/365, across the nation. Say goodbye to pending and processing times.',
    pillar_security_title: 'Unbreachable Security',
    pillar_security_text:
      'Our patented multi-layer encryption and Biometric-MFA system makes every transaction virtually unhackable. Your data is protected by quantum-proof cryptography.',
    pillar_intelligence_title: 'Predictive Intelligence',
    pillar_intelligence_text:
      'AI-driven Transaction Monitoring analyzes millions of data points in real-time, detecting and blocking fraudulent activities before they can occur.',
    // Deep Dive
    deep_dive_tag: 'Protocol Breakdown',
    deep_dive_title: 'The Mechanics Behind the QSP 7.0',
    mechanism_1_title: '1. Dynamic Tokenization Layer',
    mechanism_1_text:
      'We replace sensitive account numbers with temporary, single-use tokens during every transaction. This ensures that even if data is intercepted, no actual financial information is exposed. Ideal for secure cross-border payments and digital wallet integration.',
    mechanism_2_title: '2. Strong Customer Authentication (SCA)',
    mechanism_2_text:
      'All high-value or high-risk transactions require a confirmation using at least two independent factors: something you know (password), something you have (your device), and/or something you are (biometrics). Zero-Trust access model applied everywhere.',
    mechanism_3_title: '3. Real-Time Risk Scoring (AI)',
    mechanism_3_text:
      'Before a transaction is final, our AI engine assigns a real-time risk score based on location, device ID, historical behavior, and global threat vectors. If the score exceeds the threshold, the transfer is paused and an immediate alert is sent to you via SMS/App Notification.',
    // Trust
    trust_title: 'Security That Earns National Confidence',
    trust_1_title: 'Full Regulatory Compliance',
    trust_1_text:
      'Adhering to all national and international financial standards.',
    trust_2_title: 'Source Code Audited',
    trust_2_text: 'Third-party verification of QSP 7.0 protocols.',
    trust_3_title: 'Biometric Authentication',
    trust_3_text: 'Secure access via face or fingerprint scanning on mobile.',
    trust_4_title: 'Zero-Loss Guarantee',
    trust_4_text:
      '100% protection against fraudulent QSP-protected transactions.',
    // CTA
    cta_heading: 'Ready to Upgrade Your Financial Life?',
    cta_subtext:
      'Join the bank trusted nationwide for innovation, security, and speed. Sign up in minutes and start experiencing QSP 7.0 today.',
    cta_button: 'Get Started Now',
    // Footer
    footer_company: 'Company',
    footer_protocols: 'QSP 7.0 Protocols',
    footer_legal: 'Legal',
    footer_contact: 'Contact Us',
    footer_about: 'About Us',
    footer_careers: 'Careers',
    footer_news: 'News & Media',
    footer_rtp: 'Real-Time Payments',
    footer_ai_monitoring: 'AI Risk Monitoring',
    footer_tokenization: 'Dynamic Tokenization',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',
    footer_security_center: 'Security Center',
    footer_address:
      'Headquarters: 123 Secure Lane, Financial District, Capital City, Nation',
    footer_phone: 'Phone: +1 (800) 555-QSEC',
    footer_rights: 'All rights reserved.',
  },
  es: {
    // Meta and Nav
    meta_title: 'Banco QuantumSecure - QSP 7.0',
    nav_logo: 'QuantumSecure',
    nav_home: 'Inicio',
    nav_protocol: 'QSP 7.0',
    nav_technology: 'Tecnología',
    nav_security: 'Seguridad',
    nav_contact: 'Contacto',
    nav_login: 'Iniciar Sesión',
    // Hero
    hero_heading_1: 'El Futuro del Dinero es',
    hero_subheading:
      'Presentamos el revolucionario Protocolo QuantumSecure (QSP) 7.0: el nuevo estándar nacional para transacciones financieras instantáneas, inexpugnables e inteligentes.',
    hero_cta: 'Abra su Cuenta Segura Hoy',
    // Features
    features_title: 'QSP 7.0: Tres Pilares de Excelencia en Transacciones',
    pillar_speed_title: 'Velocidad Inigualable',
    pillar_speed_text:
      'Experimente Pagos en Tiempo Real (RTP) verdaderos. Los fondos se liquidan al instante, 24/7/365, en todo el país. Dígale adiós a los tiempos de espera y procesamiento.',
    pillar_security_title: 'Seguridad Inexpugnable',
    pillar_security_text:
      'Nuestro sistema patentado de encriptación multicapa y MFA biométrico hace que cada transacción sea prácticamente imposible de hackear. Sus datos están protegidos por criptografía cuántica.',
    pillar_intelligence_title: 'Inteligencia Predictiva',
    pillar_intelligence_text:
      'El Monitoreo de Transacciones impulsado por IA analiza millones de puntos de datos en tiempo real, detectando y bloqueando actividades fraudulentas *antes* de que puedan ocurrir.',
    // Deep Dive
    deep_dive_tag: 'Desglose del Protocolo',
    deep_dive_title: 'La Mecánica Detrás del QSP 7.0',
    mechanism_1_title: '1. Capa de Tokenización Dinámica',
    mechanism_1_text:
      'Reemplazamos los números de cuenta confidenciales con tokens temporales de un solo uso durante cada transacción. Esto garantiza que, incluso si se interceptan datos, no se expone información financiera real. Ideal para pagos transfronterizos seguros e integración con billeteras digitales.',
    mechanism_2_title: '2. Autenticación Reforzada del Cliente (SCA)',
    mechanism_2_text:
      'Todas las transacciones de alto valor o alto riesgo requieren una confirmación utilizando al menos dos factores independientes: algo que sabe (contraseña), algo que tiene (su dispositivo) y/o algo que es (biometría). Modelo de acceso de Confianza Cero aplicado en todas partes.',
    mechanism_3_title: '3. Puntuación de Riesgo en Tiempo Real (IA)',
    mechanism_3_text:
      'Antes de finalizar una transacción, nuestro motor de IA asigna una puntuación de riesgo en tiempo real basada en la ubicación, la identificación del dispositivo, el comportamiento histórico y los vectores de amenazas globales. Si la puntuación excede el umbral, la transferencia se pausa y se le envía una alerta inmediata a través de SMS/Notificación de la Aplicación.',
    // Trust
    trust_title: 'Seguridad que Gana Confianza Nacional',
    trust_1_title: 'Cumplimiento Normativo Total',
    trust_1_text:
      'Adhesión a todas las normas financieras nacionales e internacionales.',
    trust_2_title: 'Código Fuente Auditado',
    trust_2_text: 'Verificación por terceros de los protocolos QSP 7.0.',
    trust_3_title: 'Autenticación Biométrica',
    trust_3_text:
      'Acceso seguro mediante escaneo facial o de huellas dactilares en móvil.',
    trust_4_title: 'Garantía de Cero Pérdida',
    trust_4_text:
      'Protección del 100% contra transacciones fraudulentas protegidas por QSP.',
    // CTA
    cta_heading: '¿Listo para Mejorar su Vida Financiera?',
    cta_subtext:
      'Únase al banco de confianza a nivel nacional por su innovación, seguridad y velocidad. Regístrese en minutos y comience a experimentar QSP 7.0 hoy mismo.',
    cta_button: 'Comience Ahora',
    // Footer
    footer_company: 'Compañía',
    footer_protocols: 'Protocolos QSP 7.0',
    footer_legal: 'Legal',
    footer_contact: 'Contáctenos',
    footer_about: 'Acerca de Nosotros',
    footer_careers: 'Carreras',
    footer_news: 'Noticias y Medios',
    footer_rtp: 'Pagos en Tiempo Real',
    footer_ai_monitoring: 'Monitoreo de Riesgos IA',
    footer_tokenization: 'Tokenización Dinámica',
    footer_privacy: 'Política de Privacidad',
    footer_terms: 'Términos de Servicio',
    footer_security_center: 'Centro de Seguridad',
    footer_address:
      'Sede Central: 123 Secure Lane, Distrito Financiero, Ciudad Capital, Nación',
    footer_phone: 'Teléfono: +1 (800) 555-QSEC',
    footer_rights: 'Todos los derechos reservados.',
  },
};

/**
 * Switches the language of the website content between English (en) and Spanish (es).
 */
function switchLanguage() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  const langContent = languageData[currentLang];
  const elements = document.querySelectorAll('[data-lang-key]');

  elements.forEach((element) => {
    const key = element.getAttribute('data-lang-key');
    if (langContent[key]) {
      // Check if it's a title element (only applicable to meta_title)
      if (element.tagName === 'TITLE') {
        element.textContent = langContent[key];
      } else {
        element.textContent = langContent[key];
      }
    }
  });
  // Update the switcher button text
  document.getElementById('lang-switcher').textContent =
    currentLang === 'en' ? 'EN / ES' : 'ES / EN';
}

// Initialize language on load (set to English default, then execute the function to ensure all keys are populated)
window.onload = () => {
  // Set the initial state based on 'en'
  currentLang = 'es'; // Start in 'es' so the first call to switchLanguage goes to 'en'
  switchLanguage(); // Call it once to set the initial content to 'en'
};

/// Redirect function (from previous request)
function handleLoginClick() {
  console.log('Redirecting to page2.html...');
  // *** FIX: Uncommented and set destination to page2.html ***
  window.location.href = 'page2.html';
}

// Redirect function (from previous request)
function handleLoginClick() {
  console.log('Redirecting to page2.html...');
  // *** FIX: Uncommented and set destination to page2.html ***
  window.location.href = 'page2.html';
}

// Inside the script block:
function handleLoginClick() {
  window.location.href = 'page2.html';
}

// Inside window.onload:
document
  .getElementById('nav-login-span')
  .addEventListener('click', handleLoginClick);




  
          