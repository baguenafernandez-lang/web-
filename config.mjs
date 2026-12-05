// =============================================================================
// Configuración general de la web. Si cambias de dominio, solo toca SITE_URL y
// BASE_PATH (ver README, «Pasar a un dominio propio»).
// =============================================================================

// Dirección pública completa, sin barra final.
export const SITE_URL = "https://baguenafernandez-lang.github.io/web-";
// Carpeta en la que vive la web dentro del dominio, con barras a los dos lados.
// Con dominio propio sería "/".
export const BASE_PATH = "/web-/";

// Carpeta con las fotos originales (no se sube a GitHub).
export const ORIGINALES = "/Users/baguena/PERSONAL/Portfolio/Fotografía";

export const PERSONA = {
  nombre: "Álvaro Bàguena",
  email: "baguenafernandez@gmail.com",
  telefono: "+34 601 758 935",
  telefonoWa: "34601758935", // sin «+» ni espacios, para wa.me
  instagram: "https://www.instagram.com/baaaguena/",
  instagramUsuario: "@baaaguena",
  behance: "https://www.behance.net/baaaguena",
  linkedin: "https://www.linkedin.com/in/b%C3%A0guena-fern%C3%A1ndez",
};

// Perfiles que se declaran como propios en los datos estructurados (sameAs).
// Instagram, Behance y LinkedIn: confirmados como tuyos (5-12-2026).
export const SAME_AS = [PERSONA.instagram, PERSONA.behance, PERSONA.linkedin];

// Formulario (FormSubmit). La primera vez que cambie el correo hay que activarlo
// desde el email de confirmación que envía FormSubmit.
export const FORM = {
  action: `https://formsubmit.co/${PERSONA.email}`,
  ajax: `https://formsubmit.co/ajax/${PERSONA.email}`,
};

// Datos del titular para el aviso legal.
export const TITULAR = {
  nombre: "Álvaro Bàguena Fernández",
  nif: "13309930Z",
  domicilio: "Calle Sagunto, 151, 46009 València",
  email: PERSONA.email,
};

export const AÑO = 2026;
