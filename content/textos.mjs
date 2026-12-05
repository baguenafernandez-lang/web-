// =============================================================================
// Todos los textos de la web, en castellano (es) y valenciano (va).
// Cada texto es t("castellano", "valencià"). Cambia las dos versiones a la vez.
// Puedes usar <strong>, <em> y enlaces <a href="…"> dentro de los textos.
// Después de editar: `npm run build` (ver README).
// =============================================================================
const t = (es, va) => ({ es, va });

// ---- Rutas de cada página (no las cambies sin crear una redirección) --------
export const RUTAS = {
  inicio:        t("", "va/"),
  portfolio:     t("portfolio/", "va/portfoli/"),
  "p-deporte":   t("portfolio/deporte/", "va/portfoli/esport/"),
  "p-bodas":     t("portfolio/bodas/", "va/portfoli/bodes/"),
  "p-conciertos":t("portfolio/conciertos/", "va/portfoli/concerts/"),
  "p-fallas":    t("portfolio/fallas/", "va/portfoli/falles/"),
  servicios:     t("servicios/", "va/serveis/"),
  "s-deporte":   t("servicios/fotografia-deportiva/", "va/serveis/fotografia-esportiva/"),
  "s-eventos":   t("servicios/eventos/", "va/serveis/esdeveniments/"),
  "s-fallas":    t("servicios/fallas/", "va/serveis/falles/"),
  "sobre-mi":    t("sobre-mi/", "va/sobre-mi/"),
  contacto:      t("contacto/", "va/contacte/"),
  gracias:       t("contacto/gracias/", "va/contacte/gracies/"),
  "aviso-legal": t("aviso-legal/", "va/avis-legal/"),
  privacidad:    t("privacidad/", "va/privacitat/"),
};

// Direcciones de la web anterior → página nueva equivalente.
export const REDIRECCIONES = {
  "fotografo-deportivo-valencia.html": "s-deporte",
  "fotografo-eventos-valencia.html": "s-eventos",
  "contacto.html": "contacto",
  "contactos.html": "contacto",
  "gracias.html": "gracias",
  "privacidad.html": "privacidad",
  "servicios.html": "servicios",
  "galeria.html": "portfolio",
  "sobremi.html": "sobre-mi",
  "va/fotograf-esportiu-valencia.html": ["s-deporte", "va"],
  "va/fotograf-esdeveniments-valencia.html": ["s-eventos", "va"],
  "va/contacte.html": ["contacto", "va"],
  "va/gracies.html": ["gracias", "va"],
  "va/privacitat.html": ["privacidad", "va"],
};

// ---- Textos comunes ----------------------------------------------------------
export const UI = {
  saltar: t("Saltar al contenido", "Anar al contingut"),
  inicioMarca: t("Álvaro Bàguena, inicio", "Álvaro Bàguena, inici"),
  navPrincipal: t("Principal", "Principal"),
  portfolio: t("Portfolio", "Portfoli"),
  servicios: t("Servicios", "Serveis"),
  sobreMi: t("Sobre mí", "Sobre mi"),
  contacto: t("Contacto", "Contacte"),
  inicio: t("Inicio", "Inici"),
  otroIdioma: t("Valencià", "Castellano"),
  otroIdiomaCorto: t("VA", "ES"),
  migas: t("Estás en", "Estàs en"),
  whatsappFlotante: t("Escribirme por WhatsApp", "Escriure'm per WhatsApp"),
  whatsappMensaje: t("Hola, Álvaro. He visto tu web y quería preguntarte por", "Hola, Álvaro. He vist la teua web i volia preguntar-te per"),
  whatsappMensajeGeneral: t("Hola, Álvaro. He visto tu web y quería hacerte una consulta.", "Hola, Álvaro. He vist la teua web i volia fer-te una consulta."),
  nuevaVentana: t("(se abre en otra aplicación)", "(s'obri en una altra aplicació)"),
  ampliar: t("Ampliar", "Ampliar"),
  ver: t("Ver", "Veure"),
  fotosDestacadas: t("Fotos destacadas", "Fotos destacades"),
  pausar: t("Pausar las fotos", "Pausar les fotos"),
  reanudar: t("Mover las fotos", "Moure les fotos"),
  muroTitulo: t("Todas las fotos", "Totes les fotos"),
  muroAyuda: t("Arrastra o desliza para moverte por las fotos. Pulsa una para verla grande.", "Arrossega o llisca per a moure't per les fotos. Polsa'n una per a veure-la gran."),
  saltarMuro: t("Saltar las fotos e ir a las categorías", "Saltar les fotos i anar a les categories"),
  // Visor de fotos
  visor: t("Visor de fotos", "Visor de fotos"),
  cerrar: t("Cerrar", "Tancar"),
  anterior: t("Foto anterior", "Foto anterior"),
  siguiente: t("Foto siguiente", "Foto següent"),
  deTotal: t("de", "de"),
  // Pie
  pieFrase: t("Fotógrafo en Valencia y pueblos de alrededor.<br>Deporte, eventos y fallas.", "Fotògraf a València i pobles del voltant.<br>Esport, esdeveniments i falles."),
  pieContacto: t("Contacto", "Contacte"),
  piePerfiles: t("Perfiles", "Perfils"),
  pieServicios: t("Servicios", "Serveis"),
  avisoLegal: t("Aviso legal", "Avís legal"),
  privacidad: t("Privacidad", "Privacitat"),
  respuesta: t("Respondo en 24 h.", "Responc en 24 h."),
  verServicio: t("Ver el servicio", "Veure el servei"),
  pedirPresupuesto: t("Pedir presupuesto", "Demanar pressupost"),
  heTrabajadoCon: t("He trabajado con", "He treballat amb"),
  fotos: t("fotos", "fotos"),
  siguienteCategoria: t("Siguiente", "Següent"),
  volverPortfolio: t("Portfolio", "Portfoli"),
  verGaleria: t("Ver todas las fotos", "Veure totes les fotos"),
  dudas: t("Dudas frecuentes", "Dubtes freqüents"),
};

// ---- Servicios (se usan en Inicio, Servicios, el formulario y el pie) -------
export const SERVICIOS = [
  {
    id: "s-deporte",
    nombre: t("Fotografía deportiva", "Fotografia esportiva"),
    resumen: t("Clubes, deportistas y competiciones. Partidos, plantilla, cantera y packs por temporada.",
               "Clubs, esportistes i competicions. Partits, plantilla, pedrera i packs per temporada."),
    enlace: t("Cómo trabajo en deporte", "Com treballe en esport"),
    foto: "baloncesto-tiro-libre",
    encuadre: "40% 36%", // foto vertical: deja a la vista la cara y el balón al recortarla
    incluye: [t("Partidos", "Partits"), t("Plantilla", "Plantilla"), t("Cantera", "Pedrera"), t("Competiciones", "Competicions"), t("Packs por temporada", "Packs per temporada")],
  },
  {
    id: "s-eventos",
    nombre: t("Eventos y conciertos", "Esdeveniments i concerts"),
    resumen: t("Conciertos y música en directo, bodas, bautizos, comuniones, cumpleaños y otros eventos.",
               "Concerts i música en directe, bodes, bateigs, comunions, aniversaris i altres esdeveniments."),
    enlace: t("Cómo trabajo en eventos y conciertos", "Com treballe en esdeveniments i concerts"),
    foto: "concierto-cantante",
    incluye: [t("Conciertos", "Concerts"), t("Bodas", "Bodes"), t("Bautizos", "Bateigs"), t("Comuniones", "Comunions"), t("Cumpleaños", "Aniversaris")],
  },
  {
    id: "s-fallas",
    nombre: t("Fallas", "Falles"),
    resumen: t("Toda la semana fallera o actos sueltos, con fotos para el llibret y las redes.",
               "Tota la setmana fallera o actes solts, amb fotos per al llibret i les xarxes."),
    enlace: t("Cómo trabajo en fallas", "Com treballe en falles"),
    foto: "fallas-proclamacion",
    incluye: [t("Presentación", "Presentació"), t("Plantà", "Plantà"), t("Ofrenda", "Ofrena"), t("Mascletà", "Mascletà"), t("Cremà", "Cremà")],
  },
];

// Compromisos confirmados. Si cambian, cámbialos aquí y se actualizan en toda la web.
export const COMPROMISOS = {
  zona: t("Trabajo en Valencia y en los pueblos de alrededor. Si es más lejos, voy en coche y el desplazamiento se paga aparte.",
          "Treballe a València i als pobles del voltant. Si és més lluny, vaig amb cotxe i el desplaçament es paga a banda."),
  entrega: t("Entrego las fotos entre 1 y 4 semanas después, según el trabajo.",
             "Lliure les fotos entre 1 i 4 setmanes després, segons el treball."),
  precio: t("No tengo tarifas cerradas: el precio depende de lo que necesites. Cuéntamelo y te paso presupuesto.",
            "No tinc tarifes tancades: el preu depén del que necessites. Explica-m'ho i et passe pressupost."),
};

export const PASOS = [
  [t("Me escribes", "M'escrius"), t("Por el formulario, por WhatsApp o por email. Dime qué necesitas, la fecha y el lugar, si ya los sabes.", "Pel formulari, per WhatsApp o per email. Digues-me què necessites, la data i el lloc, si ja els saps.")],
  [t("Te respondo en 24 h", "Et responc en 24 h"), t("Hablamos de lo que quieres conseguir y te paso el presupuesto.", "Parlem del que vols aconseguir i et passe el pressupost.")],
  [t("Hago las fotos", "Faig les fotos"), t("Me anticipo a la acción: estoy ahí antes de que ocurra, para no perdérmelo.", "M'anticipe a l'acció: hi soc abans que passe, per a no perdre-m'ho.")],
  [t("Te las entrego", "Te les lliure"), t("Entre 1 y 4 semanas después, según el trabajo.", "Entre 1 i 4 setmanes després, segons el treball.")],
];

// ---- Formulario --------------------------------------------------------------
export const FORMULARIO = {
  asunto: t("Nueva consulta desde la web", "Nova consulta des de la web"),
  opciones: [
    // [valor que llega al correo (no cambiar sin avisar), etiqueta es, etiqueta va, clave para ?servicio=]
    ["Fotografía deportiva", "Fotografía deportiva", "Fotografia esportiva", "deporte"],
    ["Boda", "Boda", "Boda", "boda"],
    ["Concierto", "Concierto", "Concert", "concierto"],
    ["Fallas", "Fallas", "Falles", "fallas"],
    ["Otro evento", "Otro evento (bautizo, comunión, cumpleaños…)", "Altre esdeveniment (bateig, comunió, aniversari…)", "evento"],
    ["Otra consulta", "Otra consulta", "Altra consulta", "otra"],
  ],
  elige: t("Elige una opción", "Tria una opció"),
  nombre: t("Nombre", "Nom"),
  email: t("Email", "Email"),
  emailAyuda: t("Te respondo a este correo.", "Et responc a aquest correu."),
  telefono: t("Teléfono", "Telèfon"),
  servicio: t("¿Qué necesitas?", "Què necessites?"),
  fecha: t("Fecha", "Data"),
  fechaAyuda: t("Si ya la sabes.", "Si ja la saps."),
  lugar: t("Lugar", "Lloc"),
  lugarAyuda: t("Pueblo o ciudad. Ejemplo: Paterna.", "Poble o ciutat. Per exemple: Paterna."),
  mensaje: t("Cuéntame un poco más", "Explica'm una mica més"),
  mensajeAyuda: t("Qué tipo de trabajo es, cuánto dura, qué te gustaría conseguir…", "Quin tipus de treball és, quant dura, què t'agradaria aconseguir…"),
  opcional: t("opcional", "opcional"),
  privacidad: t("He leído la <a href=\"{privacidad}\">política de privacidad</a> y acepto que uses mis datos para responder a esta consulta.",
                "He llegit la <a href=\"{privacidad}\">política de privacitat</a> i accepte que uses les meues dades per a respondre aquesta consulta."),
  enviar: t("Enviar consulta", "Enviar consulta"),
  enviando: t("Enviando…", "S'està enviant…"),
  nota: t("Respondo en 24 h. Tus datos solo se usan para contestarte.", "Responc en 24 h. Les teues dades només s'usen per a contestar-te."),
  errores: {
    resumen: t("Revisa estos campos:", "Revisa aquests camps:"),
    nombre: t("Escribe tu nombre.", "Escriu el teu nom."),
    emailVacio: t("Escribe tu email para que pueda responderte.", "Escriu el teu email perquè et puga respondre."),
    emailMal: t("Revisa el email: debe tener la forma nombre@dominio.com.", "Revisa l'email: ha de tindre la forma nom@domini.com."),
    servicio: t("Elige qué necesitas.", "Tria què necessites."),
    mensaje: t("Cuéntame en una frase qué necesitas.", "Explica'm en una frase què necessites."),
    privacidad: t("Para enviar la consulta, marca la casilla de privacidad.", "Per a enviar la consulta, marca la casella de privacitat."),
    envioTitulo: t("No se ha podido enviar.", "No s'ha pogut enviar."),
    envio: t("Tu mensaje sigue aquí, no se ha perdido. Vuelve a intentarlo en un momento o escríbeme directamente a <a href=\"mailto:{email}\">{email}</a> o por <a href=\"{whatsapp}\">WhatsApp</a>.",
             "El teu missatge continua ací, no s'ha perdut. Torna-ho a intentar d'ací a un moment o escriu-me directament a <a href=\"mailto:{email}\">{email}</a> o per <a href=\"{whatsapp}\">WhatsApp</a>."),
    sinConexion: t("Parece que no hay conexión a internet. Tu mensaje sigue aquí: envíalo cuando vuelvas a tener conexión.",
                   "Pareix que no hi ha connexió a internet. El teu missatge continua ací: envia'l quan tornes a tindre connexió."),
  },
};

// ---- Logos de entidades: texto alternativo ya está en fotos.mjs --------------

// ---- Páginas -----------------------------------------------------------------
export const PAGINAS = {
  inicio: {
    titulo: t("Álvaro Bàguena · Fotógrafo en Valencia: deporte, eventos y fallas",
              "Álvaro Bàguena · Fotògraf a València: esport, esdeveniments i falles"),
    descripcion: t("Fotografía deportiva, de bodas, conciertos y fallas en Valencia y pueblos de alrededor. Cuéntame qué necesitas y te respondo en 24 h.",
                   "Fotografia esportiva, de bodes, concerts i falles a València i pobles del voltant. Explica'm què necessites i et responc en 24 h."),
    og: "general",
    h1: t("Álvaro Bàguena, fotógrafo en Valencia", "Álvaro Bàguena, fotògraf a València"),
    etiqueta: t("Fotografía · Valencia y alrededores", "Fotografia · València i voltants"),
    entradilla: t("Fotografía deportiva, bodas, conciertos y fallas en Valencia y los pueblos de alrededor.",
                  "Fotografia esportiva, bodes, concerts i falles a València i els pobles del voltant."),
    pieFotoPrincipal: t("Concurso de castells", "Concurs de castells"),
    // Frase grande que se ilumina palabra a palabra al bajar. <em> = en amarillo.
    frase: t("Acción y anticipación. Estar ahí antes de que ocurra, para <em>no perdérmelo</em>.",
             "Acció i anticipació. Ser-hi abans que passe, per a <em>no perdre-m'ho</em>."),
    // Cifras. «+20 entidades»: dato confirmado por Álvaro (5-12-2026); hay más entidades que logos en la web
    cifras: [
      ["+20", t("entidades con las que he trabajado", "entitats amb què he treballat")],
      ["24 h", t("para responderte", "per a respondre't")],
      ["1–4", t("semanas para entregarte las fotos", "setmanes per a lliurar-te les fotos")],
    ],
    reglaSeleccion: t("Portfolio", "Portfoli"),
    reglaServicios: t("Servicios", "Serveis"),
    reglaSobre: t("Quién hay detrás", "Qui hi ha darrere"),
    verPortfolio: t("Ver portfolio", "Veure el portfoli"),
    contactar: t("Contactar", "Contactar"),
    seleccion: t("Una selección", "Una selecció"),
    // pie de cada foto de la selección (mismo orden que PORTADA.seleccion en fotos.mjs)
    piesSeleccion: [
      [t("Fútbol · Paterna CdF", "Futbol · Paterna CdF"), "p-deporte", "futbol"],
      [t("Bodas", "Bodes"), "p-bodas"],
      [t("Fallas", "Falles"), "p-fallas"],
      [t("Conciertos", "Concerts"), "p-conciertos"],
      [t("Castells", "Castells"), "p-deporte", "castells"],
      [t("Baloncesto · Liga Femenina Endesa", "Bàsquet · Lliga Femenina Endesa"), "p-deporte", "baloncesto"],
    ],
    verTodo: t("Ver todo el portfolio", "Veure tot el portfoli"),
    queContratar: t("Qué puedes contratar", "Què pots contractar"),
    sobreTitulo: t("Hola, soy Álvaro, pero la gente me llama <span class=\"acento\">Bàguena</span>", "Hola, soc Álvaro, però la gent em diu <span class=\"acento\">Bàguena</span>"),
    sobreTexto: t("Antes de la cámara iba para biólogo. De ahí viene mi forma de mirar: con paciencia y atención al detalle.",
                  "Abans de la càmera anava per a biòleg. D'ací ve la meua manera de mirar: amb paciència i atenció al detall."),
    sobreEnlace: t("Más sobre mí", "Més sobre mi"),
    ctaTitulo: t("¿Tienes una fecha, un partido o un acto?", "Tens una data, un partit o un acte?"),
    ctaTexto: t("Cuéntame qué necesitas y te respondo en 24 h.", "Explica'm què necessites i et responc en 24 h."),
    ctaBoton: t("Escribirme", "Escriure'm"),
  },

  portfolio: {
    titulo: t("Portfolio de fotografía · Álvaro Bàguena", "Portfoli de fotografia · Álvaro Bàguena"),
    descripcion: t("Fotos de deporte, bodas, conciertos y fallas, ordenadas por situación para que veas cómo trabajo en cada una.",
                   "Fotos d'esport, bodes, concerts i falles, ordenades per situació perquè veges com treballe en cadascuna."),
    og: "general",
    h1: t("Portfolio", "Portfoli"),
    entradilla: t("Mis fotos ordenadas por situación, para que veas cómo trabajo en cada una. Elige una para ver todas sus fotos.",
                  "Les meues fotos ordenades per situació, perquè veges com treballe en cadascuna. Tria'n una per a veure-hi totes les fotos."),
    serviciosTexto: t("¿Quieres saber cómo se contrata cada trabajo?", "Vols saber com es contracta cada treball?"),
  },

  // Categorías del portfolio. «muestra»: las 3 fotos de la tarjeta en el índice.
  "p-deporte": {
    titulo: t("Fotografía deportiva: baloncesto, fútbol y castells · Portfolio", "Fotografia esportiva: bàsquet, futbol i castells · Portfoli"),
    descripcion: t("Liga Femenina Endesa con Valencia Basket, fútbol con el Paterna CdF y un concurso de castells: partido, grada y celebración.",
                   "Lliga Femenina Endesa amb el Valencia Basket, futbol amb el Paterna CdF i un concurs de castells: partit, grada i celebració."),
    og: "deporte",
    h1: t("Deporte", "Esport"),
    tarjeta: t("Baloncesto, fútbol y castells: partido, grada y celebración.", "Bàsquet, futbol i castells: partit, grada i celebració."),
    entradilla: t("Partido, grada y celebración. Fotos de la Liga Femenina Endesa con Valencia Basket, del Paterna CdF y de un concurso de castells.",
                  "Partit, grada i celebració. Fotos de la Lliga Femenina Endesa amb el Valencia Basket, del Paterna CdF i d'un concurs de castells."),
    secciones: [
      ["baloncesto", t("Baloncesto", "Bàsquet"), t("Liga Femenina Endesa · Valencia Basket", "Lliga Femenina Endesa · Valencia Basket"), t("baloncesto", "basquet")],
      ["futbol", t("Fútbol", "Futbol"), t("Paterna CdF · primer equipo y cantera", "Paterna CdF · primer equip i pedrera"), t("futbol", "futbol")],
      ["castells", t("Castells", "Castells"), t("Concurso de castells", "Concurs de castells"), t("castells", "castells")],
    ],
    muestra: ["baloncesto-bandeja", "futbol-abrazo-gol", "castells-enxaneta"],
    servicio: "s-deporte",
    formulario: "deporte",
    cta: t("¿Necesitas fotos para tu club o tu competición?", "Necessites fotos per al teu club o la teua competició?"),
    ctaTexto: t("Partidos, plantilla, cantera o toda la temporada.", "Partits, plantilla, pedrera o tota la temporada."),
  },
  "p-bodas": {
    titulo: t("Fotografía de boda · Portfolio · Álvaro Bàguena", "Fotografia de boda · Portfoli · Álvaro Bàguena"),
    descripcion: t("Una boda contada de la ceremonia a la fiesta, sin poses forzadas: la espera, los nervios, el banquete y el baile.",
                   "Una boda contada de la cerimònia a la festa, sense poses forçades: l'espera, els nervis, el banquet i el ball."),
    og: "bodas",
    h1: t("Bodas", "Bodes"),
    tarjeta: t("Una boda entera, de la ceremonia a la fiesta.", "Una boda sencera, de la cerimònia a la festa."),
    entradilla: t("Una boda contada de principio a fin y sin poses forzadas: la espera, la ceremonia, el banquete y la fiesta. Las fotos siguen el orden del día.",
                  "Una boda contada de principi a fi i sense poses forçades: l'espera, la cerimònia, el banquet i la festa. Les fotos segueixen l'orde del dia."),
    secciones: [["bodas"]],
    muestra: ["boda-petalos", "boda-nino-alianzas", "boda-baile-bn"],
    servicio: "s-eventos",
    servicioAncla: t("bodas", "bodes"),
    formulario: "boda",
    cta: t("¿Te casas pronto?", "Et cases prompte?"),
    ctaTexto: t("Cuéntame la fecha y el lugar y hablamos.", "Explica'm la data i el lloc i en parlem."),
  },
  "p-conciertos": {
    titulo: t("Fotografía de conciertos · Portfolio · Álvaro Bàguena", "Fotografia de concerts · Portfoli · Álvaro Bàguena"),
    descripcion: t("Música en directo con la luz del escenario: el grupo tocando, el público y el retrato después del concierto.",
                   "Música en directe amb la llum de l'escenari: el grup tocant, el públic i el retrat després del concert."),
    og: "conciertos",
    h1: t("Conciertos", "Concerts"),
    tarjeta: t("Música en directo con la luz del escenario.", "Música en directe amb la llum de l'escenari."),
    entradilla: t("Música en directo con la luz que hay en el escenario: el grupo tocando y el retrato de después.",
                  "Música en directe amb la llum que hi ha a l'escenari: el grup tocant i el retrat de després."),
    secciones: [["conciertos"]],
    muestra: ["concierto-guitarra-bateria", "concierto-cantante", "concierto-bateria-bn"],
    servicio: "s-eventos",
    servicioAncla: t("conciertos", "concerts"),
    formulario: "concierto",
    cta: t("¿Tocas pronto?", "Toques prompte?"),
    ctaTexto: t("Cuéntame la fecha y la sala y hablamos.", "Explica'm la data i la sala i en parlem."),
  },
  "p-fallas": {
    titulo: t("Fotografía de fallas · Portfolio · Álvaro Bàguena", "Fotografia de falles · Portfoli · Álvaro Bàguena"),
    descripcion: t("La proclamación de una fallera mayor en el casal, contada desde dentro de la comisión.",
                   "La proclamació d'una fallera major al casal, contada des de dins de la comissió."),
    og: "fallas",
    h1: t("Fallas", "Falles"),
    tarjeta: t("Un acto en el casal, contado desde dentro.", "Un acte al casal, contat des de dins."),
    entradilla: t("La proclamación de una fallera mayor en el casal, contada desde dentro de la comisión: los abrazos, los regalos y la emoción.",
                  "La proclamació d'una fallera major al casal, contada des de dins de la comissió: les abraçades, els regals i l'emoció."),
    secciones: [["fallas"]],
    muestra: ["fallas-abrazo", "fallas-infantiles", "fallas-dedicatoria"],
    servicio: "s-fallas",
    formulario: "fallas",
    cta: t("¿Buscas fotógrafo para tu comisión?", "Busques fotògraf per a la teua comissió?"),
    ctaTexto: t("Toda la semana fallera o actos sueltos.", "Tota la setmana fallera o actes solts."),
  },

  servicios: {
    titulo: t("Servicios de fotografía en Valencia · Álvaro Bàguena", "Serveis de fotografia a València · Álvaro Bàguena"),
    descripcion: t("Fotografía deportiva, de eventos y de fallas. Cómo trabajo, cuándo entrego las fotos y dónde me desplazo.",
                   "Fotografia esportiva, d'esdeveniments i de falles. Com treballe, quan lliure les fotos i on em desplace."),
    og: "general",
    h1: t("Servicios", "Serveis"),
    entradilla: t("Tres tipos de trabajo, una misma forma de hacerlo. Aquí tienes lo que es común a todos; en cada servicio, los detalles.",
                  "Tres tipus de treball, una mateixa manera de fer-lo. Ací tens el que és comú a tots; en cada servei, els detalls."),
    comoTrabajo: t("Cómo trabajo", "Com treballe"),
    zonaTitulo: t("Dónde trabajo", "On treballe"),
    precioTitulo: t("Precio", "Preu"),
    necesitoTitulo: t("Qué necesito saber para el presupuesto", "Què necessite saber per al pressupost"),
    necesitoTexto: t("Con esto te paso presupuesto. Si aún no lo tienes todo claro, escríbeme igual y lo vemos juntos.",
                     "Amb això et passe pressupost. Si encara no ho tens tot clar, escriu-me igualment i ho veiem junts."),
    reglaTres: t("Tres servicios", "Tres serveis"),
    reglaProceso: t("Proceso", "Procés"),
    reglaCondiciones: t("Condiciones", "Condicions"),
    entregaTitulo: t("Entrega", "Lliurament"),
    necesito: [
      t("Qué tipo de trabajo es", "Quin tipus de treball és"),
      t("La fecha, si ya la sabes", "La data, si ja la saps"),
      t("El lugar", "El lloc"),
      t("Cuánto dura, más o menos", "Quant dura, més o menys"),
      t("Para qué quieres las fotos (recuerdo, redes, prensa, llibret…)", "Per a què vols les fotos (record, xarxes, premsa, llibret…)"),
    ],
  },

  "s-deporte": {
    titulo: t("Fotógrafo deportivo en Valencia · Álvaro Bàguena", "Fotògraf esportiu a València · Álvaro Bàguena"),
    descripcion: t("Fotografía deportiva para clubes, deportistas y competiciones en Valencia y alrededores: partidos, plantilla, cantera y packs por temporada.",
                   "Fotografia esportiva per a clubs, esportistes i competicions a València i voltants: partits, plantilla, pedrera i packs per temporada."),
    og: "deporte",
    h1: t("Fotografía deportiva en Valencia", "Fotografia esportiva a València"),
    entradilla: t("Para clubes, deportistas y competiciones de Valencia y los pueblos de alrededor. He trabajado en la Liga Femenina Endesa con Valencia Basket, con el Paterna CdF y en un concurso de castells.",
                  "Per a clubs, esportistes i competicions de València i els pobles del voltant. He treballat en la Lliga Femenina Endesa amb el Valencia Basket, amb el Paterna CdF i en un concurs de castells."),
    bloques: [
      [t("Para quién", "Per a qui"), t("Clubes que quieren fotos de sus partidos y de su gente, deportistas que necesitan imágenes propias y organizadores de competiciones.",
                                       "Clubs que volen fotos dels seus partits i de la seua gent, esportistes que necessiten imatges pròpies i organitzadors de competicions.")],
      [t("Qué cubro", "Què cobrisc"), t("Partidos, fotos de plantilla, cantera y competiciones. También packs por temporada para clubes: lo hablamos según el calendario.",
                                         "Partits, fotos de plantilla, pedrera i competicions. També packs per temporada per a clubs: ho parlem segons el calendari.")],
      [t("Cómo lo cuento", "Com ho conte"), t("No solo la jugada: también el banquillo, la grada, la cantera y la celebración. Lo que pasa alrededor del partido también es el partido.",
                                               "No sols la jugada: també la banqueta, la grada, la pedrera i la celebració. El que passa al voltant del partit també és el partit.")],
    ],
    ejemplos: ["baloncesto-bandeja", "futbol-plantilla", "castells-torre", "futbol-entrenador"],
    portfolio: "p-deporte",
    formulario: "deporte",
    dudas: [
      [t("¿Haces packs por temporada?", "Fas packs per temporada?"), t("Sí. Para clubes que quieren cubrir varios partidos o toda la temporada. Cuéntame cuántos partidos y qué categorías y te paso presupuesto.", "Sí. Per a clubs que volen cobrir diversos partits o tota la temporada. Explica'm quants partits i quines categories i et passe pressupost.")],
    ],
    cta: t("¿Hablamos de tu club o tu competición?", "Parlem del teu club o la teua competició?"),
  },

  "s-eventos": {
    titulo: t("Fotógrafo de bodas y conciertos en Valencia · Álvaro Bàguena", "Fotògraf de bodes i concerts a València · Álvaro Bàguena"),
    descripcion: t("Fotografía de bodas, conciertos, bautizos, comuniones y cumpleaños en Valencia y alrededores, con estilo documental y sin poses forzadas.",
                   "Fotografia de bodes, concerts, bateigs, comunions i aniversaris a València i voltants, amb estil documental i sense poses forçades."),
    og: "bodas",
    h1: t("Fotografía de eventos: bodas y conciertos", "Fotografia d'esdeveniments: bodes i concerts"),
    entradilla: t("Bodas, conciertos y otros eventos en Valencia y los pueblos de alrededor. Cuento lo que pasa tal como pasa, sin poses forzadas.",
                  "Bodes, concerts i altres esdeveniments a València i els pobles del voltant. Conte el que passa tal com passa, sense poses forçades."),
    secciones: [
      {
        id: t("bodas", "bodes"),
        titulo: t("Bodas", "Bodes"),
        texto: t("Cuento el día entero en orden: la espera, la ceremonia, la salida, el banquete y la fiesta. Busco los momentos que pasan sin que nadie los prepare: los niños entre las sillas, una risa en la mesa, el baile.",
                 "Conte el dia sencer en orde: l'espera, la cerimònia, l'eixida, el banquet i la festa. Busque els moments que passen sense que ningú els prepare: els xiquets entre les cadires, una rialla a la taula, el ball."),
        ejemplos: ["boda-novio-espera", "boda-petalos", "boda-novia-amigas"],
        portfolio: "p-bodas",
        formulario: "boda",
      },
      {
        id: t("conciertos", "concerts"),
        titulo: t("Conciertos", "Concerts"),
        texto: t("Para grupos, artistas y salas. Trabajo con la luz del escenario y sin molestar ni al público ni a quien toca. Y, si queréis, un retrato del grupo.",
                 "Per a grups, artistes i sales. Treballe amb la llum de l'escenari i sense molestar ni el públic ni qui toca. I, si voleu, un retrat del grup."),
        ejemplos: ["concierto-guitarra-bateria", "concierto-bateria-bn", "concierto-grupo"],
        portfolio: "p-conciertos",
        formulario: "concierto",
      },
    ],
    otrosTitulo: t("Otros eventos", "Altres esdeveniments"),
    otrosTexto: t("También hago bautizos, comuniones, cumpleaños y otras celebraciones, con la misma forma de trabajar. Todavía no tengo galería de estos eventos en la web.",
                  "També faig bateigs, comunions, aniversaris i altres celebracions, amb la mateixa manera de treballar. Encara no tinc galeria d'aquests esdeveniments a la web."),
    cta: t("¿Tienes una fecha?", "Tens una data?"),
  },

  "s-fallas": {
    titulo: t("Fotógrafo de fallas en Valencia · Álvaro Bàguena", "Fotògraf de falles a València · Álvaro Bàguena"),
    descripcion: t("Fotografía de fallas para comisiones: toda la semana fallera o actos sueltos, con fotos para el llibret y las redes.",
                   "Fotografia de falles per a comissions: tota la setmana fallera o actes solts, amb fotos per al llibret i les xarxes."),
    og: "fallas",
    h1: t("Fotografía de fallas", "Fotografia de falles"),
    entradilla: t("Para comisiones que quieren guardar su año fallero: toda la semana o solo los actos que elijáis.",
                  "Per a comissions que volen guardar el seu any faller: tota la setmana o només els actes que trieu."),
    bloques: [
      [t("Qué actos cubro", "Quins actes cobrisc"), t("Todos: presentación, actos en el casal, plantà, ofrenda, mascletà y cremà. Podéis contratar la semana entera o actos sueltos.",
                                                      "Tots: presentació, actes al casal, plantà, ofrena, mascletà i cremà. Podeu contractar la setmana sencera o actes solts.")],
      [t("Para qué sirven las fotos", "Per a què serveixen les fotos"), t("Para el llibret, para las redes de la comisión y para el recuerdo de toda la comisión.",
                                                                          "Per al llibret, per a les xarxes de la comissió i per al record de tota la comissió.")],
      [t("Cómo lo cuento", "Com ho conte"), t("Desde dentro de la comisión: los nervios de antes, los abrazos, los infantiles y la gente que lo hace posible.",
                                               "Des de dins de la comissió: els nervis d'abans, les abraçades, els infantils i la gent que ho fa possible.")],
    ],
    ejemplos: ["fallas-proclamacion", "fallas-infantiles", "fallas-dedicatoria"],
    portfolio: "p-fallas",
    formulario: "fallas",
    dudas: [
      [t("¿Puedo contratar solo un acto?", "Puc contractar només un acte?"), t("Sí. Dime qué acto, la fecha y la hora y te paso presupuesto.", "Sí. Digues-me quin acte, la data i l'hora i et passe pressupost.")],
    ],
    cta: t("¿Hablamos de vuestra falla?", "Parlem de la vostra falla?"),
  },

  "sobre-mi": {
    titulo: t("Sobre mí · Álvaro Bàguena, fotógrafo en Valencia", "Sobre mi · Álvaro Bàguena, fotògraf a València"),
    descripcion: t("Soy Álvaro Bàguena, fotógrafo en Valencia. Cómo miro, cómo trabajo y con quién he trabajado.",
                   "Soc Álvaro Bàguena, fotògraf a València. Com mire, com treballe i amb qui he treballat."),
    og: "general",
    h1: t("Sobre mí", "Sobre mi"),
    retratoAlt: t("Álvaro Bàguena de pie, mirando la pantalla de su cámara", "Álvaro Bàguena dret, mirant la pantalla de la seua càmera"),
    parrafos: [
      t("Hola, soy Álvaro. Hago fotos de deporte, eventos y fallas en Valencia y en los pueblos de alrededor.",
        "Hola, soc Álvaro. Faig fotos d'esport, esdeveniments i falles a València i als pobles del voltant."),
      t("Antes de la cámara iba para biólogo. De ahí viene mi forma de mirar: con paciencia y atención al detalle.",
        "Abans de la càmera anava per a biòleg. D'ací ve la meua manera de mirar: amb paciència i atenció al detall."),
      t("Me muevo igual en una pista que en una boda o en un casal. En todos, la clave es adelantarse al momento y estar donde tiene que estar la cámara sin molestar a nadie.",
        "Em moc igual en una pista que en una boda o en un casal. En tots, la clau és avançar-se al moment i estar on ha d'estar la càmera sense molestar ningú."),
      t("Ahora estudio Diseño Gráfico y Tecnologías Creativas en la Universidad Europea de Valencia.",
        "Ara estudie Disseny Gràfic i Tecnologies Creatives a la Universitat Europea de València."),
    ],
    instagram: t("Sígueme en Instagram", "Segueix-me a Instagram"),
    cta: t("¿Trabajamos juntos?", "Treballem junts?"),
  },

  contacto: {
    titulo: t("Contacto · Álvaro Bàguena, fotógrafo en Valencia", "Contacte · Álvaro Bàguena, fotògraf a València"),
    descripcion: t("Cuéntame qué necesitas, la fecha y el lugar. Te respondo en 24 h por email o WhatsApp.",
                   "Explica'm què necessites, la data i el lloc. Et responc en 24 h per email o WhatsApp."),
    og: "general",
    h1: t("Contacto", "Contacte"),
    entradilla: t("Cuéntame qué necesitas, la fecha y el lugar. Te respondo en 24 h.",
                  "Explica'm què necessites, la data i el lloc. Et responc en 24 h."),
    alternativasTitulo: t("¿Prefieres otra vía?", "Prefereixes una altra via?"),
  },

  gracias: {
    titulo: t("Mensaje enviado · Álvaro Bàguena", "Missatge enviat · Álvaro Bàguena"),
    descripcion: t("Tu consulta se ha enviado.", "La teua consulta s'ha enviat."),
    og: "general",
    noindex: true,
    h1: t("Gracias, ya tengo tu mensaje", "Gràcies, ja tinc el teu missatge"),
    texto: t("Te respondo en 24 h al email que me has dejado. Si no ves mi respuesta, mira en la carpeta de spam. Si es urgente, escríbeme por WhatsApp.",
             "Et responc en 24 h a l'email que m'has deixat. Si no veus la meua resposta, mira a la carpeta de correu brossa. Si és urgent, escriu-me per WhatsApp."),
    mientras: t("Mientras tanto, puedes ver el portfolio.", "Mentrestant, pots veure el portfoli."),
  },

  "aviso-legal": {
    titulo: t("Aviso legal · Álvaro Bàguena", "Avís legal · Álvaro Bàguena"),
    descripcion: t("Datos del titular de la web y condiciones de uso.", "Dades del titular de la web i condicions d'ús."),
    og: "general",
    noindex: true,
    h1: t("Aviso legal", "Avís legal"),
  },

  privacidad: {
    titulo: t("Política de privacidad · Álvaro Bàguena", "Política de privacitat · Álvaro Bàguena"),
    descripcion: t("Qué datos recojo, para qué y qué servicios intervienen.", "Quines dades arreplegue, per a què i quins serveis hi intervenen."),
    og: "general",
    noindex: true,
    h1: t("Política de privacidad", "Política de privacitat"),
  },
};

// ---- Textos legales (orientativos: conviene que los revise un profesional) ---
// {nombre}, {nif}, {domicilio}, {email} y {web} se rellenan con config.mjs.
export const LEGAL = {
  aviso: t(`
<h2>Titular de la web</h2>
<ul>
  <li>Titular: {nombre}</li>
  <li>NIF: {nif}</li>
  <li>Domicilio: {domicilio}</li>
  <li>Email: <a href="mailto:{email}">{email}</a></li>
  <li>Actividad: fotografía</li>
</ul>
<h2>Uso de la web</h2>
<p>Esta web presenta mi trabajo como fotógrafo y permite contactar conmigo. Al usarla te comprometes a hacerlo de forma lícita.</p>
<h2>Propiedad intelectual</h2>
<p>Las fotografías, los textos y el logotipo son míos, salvo los logotipos de las entidades con las que he trabajado, que pertenecen a sus titulares. No se pueden copiar, publicar ni modificar sin mi permiso por escrito. Si quieres usar alguna foto, escríbeme.</p>
<h2>Enlaces</h2>
<p>La web enlaza a servicios de otras empresas (Instagram, Behance, LinkedIn, WhatsApp). No soy responsable de su contenido ni de cómo tratan tus datos: consulta sus condiciones.</p>
`, `
<h2>Titular de la web</h2>
<ul>
  <li>Titular: {nombre}</li>
  <li>NIF: {nif}</li>
  <li>Domicili: {domicilio}</li>
  <li>Email: <a href="mailto:{email}">{email}</a></li>
  <li>Activitat: fotografia</li>
</ul>
<h2>Ús de la web</h2>
<p>Aquesta web presenta el meu treball com a fotògraf i permet contactar amb mi. En usar-la et comprometes a fer-ho de manera lícita.</p>
<h2>Propietat intel·lectual</h2>
<p>Les fotografies, els textos i el logotip són meus, excepte els logotips de les entitats amb què he treballat, que pertanyen als seus titulars. No es poden copiar, publicar ni modificar sense el meu permís per escrit. Si vols usar alguna foto, escriu-me.</p>
<h2>Enllaços</h2>
<p>La web enllaça amb serveis d'altres empreses (Instagram, Behance, LinkedIn, WhatsApp). No sóc responsable del seu contingut ni de com tracten les teues dades: consulta les seues condicions.</p>
`),
  privacidad: t(`
<h2>Quién es el responsable</h2>
<p>{nombre}, NIF {nif}, {domicilio}. Email: <a href="mailto:{email}">{email}</a>.</p>
<h2>Qué datos recojo y para qué</h2>
<p>Solo los que escribes en el formulario de contacto: nombre, email y, si los das, teléfono, tipo de trabajo, fecha, lugar y mensaje. Los uso para responder a tu consulta y, si me lo pides, para preparar un presupuesto. No los uso para publicidad ni los vendo.</p>
<p>La base legal es tu consentimiento, que das al marcar la casilla del formulario, y la aplicación de medidas precontractuales que tú pides (el presupuesto).</p>
<h2>Qué servicios intervienen</h2>
<ul>
  <li><strong>FormSubmit</strong> (formsubmit.co) recibe el formulario y me lo reenvía por correo. Puedes consultar su política de privacidad en su web.</li>
  <li><strong>Gmail</strong> (Google) es el correo en el que recibo y guardo tu consulta.</li>
  <li><strong>GitHub Pages</strong> (GitHub) aloja la web. Como cualquier servidor, registra datos técnicos de las visitas, como la dirección IP, por motivos de seguridad.</li>
  <li><strong>WhatsApp</strong> (Meta): solo si pulsas un enlace de WhatsApp. En ese momento sales de esta web y se aplican las condiciones de WhatsApp.</li>
</ul>
<h2>Cookies y estadísticas</h2>
<p>Esta web no usa cookies, ni herramientas de estadísticas, ni publicidad. Las fuentes tipográficas se sirven desde la propia web, sin conectar con servicios externos.</p>
<h2>Cuánto tiempo guardo tus datos</h2>
<p>El tiempo necesario para atender tu consulta. Si me encargas un trabajo, el que exija la ley para la facturación.</p>
<h2>Tus derechos</h2>
<p>Puedes pedirme acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o llevártelos, y retirar tu consentimiento cuando quieras. Escríbeme a <a href="mailto:{email}">{email}</a>. Si crees que no he atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
`, `
<h2>Qui és el responsable</h2>
<p>{nombre}, NIF {nif}, {domicilio}. Email: <a href="mailto:{email}">{email}</a>.</p>
<h2>Quines dades arreplegue i per a què</h2>
<p>Només les que escrius en el formulari de contacte: nom, email i, si les dones, telèfon, tipus de treball, data, lloc i missatge. Les use per a respondre la teua consulta i, si m'ho demanes, per a preparar un pressupost. No les use per a publicitat ni les venc.</p>
<p>La base legal és el teu consentiment, que dones en marcar la casella del formulari, i l'aplicació de mesures precontractuals que tu demanes (el pressupost).</p>
<h2>Quins serveis hi intervenen</h2>
<ul>
  <li><strong>FormSubmit</strong> (formsubmit.co) rep el formulari i me'l reenvia per correu. Pots consultar la seua política de privacitat en la seua web.</li>
  <li><strong>Gmail</strong> (Google) és el correu en què rebo i guarde la teua consulta.</li>
  <li><strong>GitHub Pages</strong> (GitHub) allotja la web. Com qualsevol servidor, registra dades tècniques de les visites, com l'adreça IP, per motius de seguretat.</li>
  <li><strong>WhatsApp</strong> (Meta): només si prems un enllaç de WhatsApp. En aquell moment ixes d'aquesta web i s'apliquen les condicions de WhatsApp.</li>
</ul>
<h2>Galetes i estadístiques</h2>
<p>Aquesta web no usa galetes, ni eines d'estadístiques, ni publicitat. Les fonts tipogràfiques se serveixen des de la mateixa web, sense connectar amb serveis externs.</p>
<h2>Quant de temps guarde les teues dades</h2>
<p>El temps necessari per a atendre la teua consulta. Si m'encarregues un treball, el que exigisca la llei per a la facturació.</p>
<h2>Els teus drets</h2>
<p>Pots demanar-me accedir a les teues dades, corregir-les, esborrar-les, limitar-ne l'ús, oposar-t'hi o emportar-te-les, i retirar el teu consentiment quan vulgues. Escriu-me a <a href="mailto:{email}">{email}</a>. Si creus que no he atés bé la teua petició, pots reclamar davant de l'Agència Espanyola de Protecció de Dades (aepd.es).</p>
`),
};

export const NO_ENCONTRADA = {
  titulo: "Página no encontrada · Pàgina no trobada",
  es: {
    h1: "No encuentro esta página",
    texto: "Puede que la dirección esté mal escrita o que la página haya cambiado de sitio. Prueba con una de estas:",
  },
  va: {
    h1: "No trobe aquesta pàgina",
    texto: "Pot ser que l'adreça estiga mal escrita o que la pàgina haja canviat de lloc. Prova amb una d'aquestes:",
  },
};
