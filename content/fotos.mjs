// =============================================================================
// Fotos del portfolio. Cada línea es una foto:
//   [archivo original (dentro de ORIGINALES), nombre en la web, texto alternativo en
//    castellano, texto alternativo en valenciano]
// El orden de cada lista es el orden en la galería.
// Para añadir una foto: copia una línea, cambia los cuatro valores y ejecuta
// `npm run imagenes` y `npm run build` (ver README).
// El texto alternativo describe lo que se ve; no repitas «fotógrafo en Valencia».
// =============================================================================

const B = "deportes/básket/";
const F = "deportes/futbol/";
const C = "deportes/castells/";
const W = "bodas/";
const K = "conciertos/";
const L = "fallas/";

export const SECCIONES = {
  baloncesto: [
    [B + "B14A2714.jpg", "baloncesto-jugadora", "Jugadora de Valencia Basket concentrada en la pista", "Jugadora del Valencia Basket concentrada a la pista"],
    [B + "B14A3443-2.jpg", "baloncesto-tiro-libre", "Jugadora de Valencia Basket lanzando un tiro libre", "Jugadora del Valencia Basket llançant un tir lliure"],
    [B + "B14A2629.jpg", "baloncesto-aficion", "Afición animando con bufandas en la grada, en blanco y negro", "Afició animant amb bufandes a la grada, en blanc i negre"],
    [B + "B14A4212.jpg", "baloncesto-bandeja", "Jugadora lanzando a canasta con el brazo extendido", "Jugadora llançant a cistella amb el braç estés"],
    [B + "B14A0122.jpg", "baloncesto-pina", "Equipo haciendo piña en la pista antes del partido", "Equip fent pinya a la pista abans del partit"],
    [B + "B14A2451.jpg", "baloncesto-mirada", "Jugadora de Valencia Basket siguiendo el juego", "Jugadora del Valencia Basket seguint el joc"],
    [B + "B14A4204.jpg", "baloncesto-entrada", "Entrada a canasta entre dos defensoras", "Entrada a cistella entre dues defenses"],
    [B + "B14A4130.jpg", "baloncesto-mascota", "Mascota de Valencia Basket animando al público", "Mascota del Valencia Basket animant el públic"],
  ],
  futbol: [
    [F + "B14A4732-2.jpg", "futbol-plantilla", "Foto de plantilla del Paterna CdF antes del partido", "Foto de plantilla del Paterna CdF abans del partit"],
    [F + "posts paterna-01.jpg", "futbol-duelo", "Duelo por el balón en un partido del Paterna CdF", "Duel per la pilota en un partit del Paterna CdF"],
    [F + "B14A9787.jpg", "futbol-entrenador", "Entrenador dando instrucciones desde la banda, en blanco y negro", "Entrenador donant instruccions des de la banda, en blanc i negre"],
    [F + "B14A0091-2.jpg", "futbol-celebracion", "Jugadores del Paterna CdF celebrando sobre el césped", "Jugadors del Paterna CdF celebrant sobre la gespa"],
    [F + "B14A9617.jpg", "futbol-perfil", "Jugador del Paterna CdF de perfil, a la espera de la jugada", "Jugador del Paterna CdF de perfil, a l'espera de la jugada"],
    [F + "posts paterna-05.jpg", "futbol-abrazo-gol", "Dos jugadores del Paterna CdF se abrazan para celebrar un gol", "Dos jugadors del Paterna CdF s'abracen per a celebrar un gol"],
    [F + "B14A1654.jpg", "futbol-cantera-grada", "Grada llena de jugadores de la cantera animando", "Grada plena de jugadors de la pedrera animant"],
    [F + "B14A4717.jpg", "futbol-bengala", "Bengala de humo en la grada, en blanco y negro", "Bengala de fum a la grada, en blanc i negre"],
    [F + "B14A6424.jpg", "futbol-companeros", "Dos jugadores del Paterna CdF sonriendo tras el partido", "Dos jugadors del Paterna CdF somrient després del partit"],
    [F + "B14A7396.JPG", "futbol-cantera-partido", "Jugadores disputando un balón en un partido de cantera", "Jugadors disputant una pilota en un partit de pedrera"],
    [F + "POST PATERNA-06.jpg", "futbol-control", "Jugador controlando el balón en el entrenamiento", "Jugador controlant la pilota a l'entrenament"],
    [F + "B14A4738.jpg", "futbol-luz-grada", "Rayos de luz sobre la grada, en blanco y negro", "Raigs de llum sobre la grada, en blanc i negre"],
    [F + "B14A9548-4.jpg", "futbol-formacion", "Equipo alineado en el campo antes del pitido inicial", "Equip alineat al camp abans del xiulet inicial"],
    [F + "posts paterna-02.jpg", "futbol-retrato-joven", "Retrato de un jugador joven con chaqueta verde", "Retrat d'un jugador jove amb jaqueta verda"],
    [F + "B14A1182.jpg", "futbol-salida-campo", "Salida al campo del equipo junto a niños de la cantera", "Eixida al camp de l'equip amb xiquets de la pedrera"],
  ],
  castells: [
    [C + "B14A4219.JPG", "castells-pinya", "La pinya de una colla sosteniendo el castillo", "La pinya d'una colla sostenint el castell"],
    [C + "B14A4464-3.JPG", "castells-torre", "Castillo humano completo bajo los focos del pabellón", "Castell complet sota els focus del pavelló"],
    [C + "B14A4292.JPG", "castells-enxaneta", "La enxaneta corona el castillo levantando la mano", "L'enxaneta corona el castell alçant la mà"],
    [C + "B14A4300.JPG", "castells-brazos-alto", "Colla celebrando con los brazos en alto", "Colla celebrant amb els braços en alt"],
    [C + "B14A4280.JPG", "castells-abrazo", "Castelleras abrazándose tras completar el castillo", "Castelleres abraçant-se després de completar el castell"],
    [C + "B14A4432.JPG", "castells-tronco", "Castellers subiendo por el tronco del castillo", "Castellers pujant pel tronc del castell"],
    [C + "B14A4303.JPG", "castells-emocion", "Castellers emocionados abrazándose", "Castellers emocionats abraçant-se"],
    [C + "B14A4289.JPG", "castells-panuelo", "Casteller con pañuelo rojo en plena pinya", "Casteller amb mocador roig en plena pinya"],
    [C + "B14A4402-3.JPG", "castells-levantan", "Castellers levantando a un compañero para celebrar", "Castellers alçant un company per a celebrar"],
    [C + "IMG_6179.JPG", "castells-trepa", "Castellera trepando entre sus compañeros", "Castellera enfilant-se entre els seus companys"],
    [C + "B14A4429-3.JPG", "castells-concurso", "Colla celebrando un castillo en el concurso", "Colla celebrant un castell al concurs"],
  ],
  bodas: [
    [W + "IMG_7970.JPG", "boda-ninos-sillas", "Dos niños jugando entre las sillas antes de la ceremonia", "Dos xiquets jugant entre les cadires abans de la cerimònia"],
    [W + "IMG_7966.JPG", "boda-invitados-ceremonia", "Invitados emocionados durante la ceremonia", "Convidats emocionats durant la cerimònia"],
    [W + "IMG_7965.JPG", "boda-novio-espera", "El novio espera sonriente bajo el arco", "El nuvi espera somrient sota l'arc"],
    [W + "IMG_7968.JPG", "boda-novio-entrada", "El novio camina acompañado hacia la ceremonia", "El nuvi camina acompanyat cap a la cerimònia"],
    [W + "IMG_7967.JPG", "boda-nino-alianzas", "Un niño acerca las alianzas a los novios", "Un xiquet acosta les aliances als nuvis"],
    [W + "IMG_7972.JPG", "boda-novios-salida", "Los novios salen de la ceremonia entre los invitados", "Els nuvis ixen de la cerimònia entre els convidats"],
    [W + "IMG_7974.JPG", "boda-petalos", "Lluvia de pétalos a la salida de los novios", "Pluja de pètals a l'eixida dels nuvis"],
    [W + "IMG_7962.JPG", "boda-banquete-risas", "Invitados riendo durante el banquete", "Convidats rient durant el banquet"],
    [W + "IMG_7960.JPG", "boda-brindis", "El novio brinda de pie en el banquete", "El nuvi brinda dempeus al banquet"],
    [W + "IMG_7961.JPG", "boda-ramo", "La novia levanta el ramo al entrar al banquete", "La núvia alça el ram en entrar al banquet"],
    [W + "IMG_7964.JPG", "boda-servilletas", "Invitados agitando servilletas en el banquete", "Convidats agitant tovallons al banquet"],
    [W + "IMG_7958.JPG", "boda-novia-mesas", "La novia recorre las mesas entre aplausos", "La núvia recorre les taules entre aplaudiments"],
    [W + "IMG_7959.JPG", "boda-novia-puerta", "La novia baila al pasar por la puerta del salón", "La núvia balla en passar per la porta del saló"],
    [W + "IMG_7981.JPG", "boda-novia-amigas", "La novia baila rodeada de amigas", "La núvia balla envoltada d'amigues"],
    [W + "IMG_7980.JPG", "boda-baile-bn", "La novia baila con el brazo en alto, en blanco y negro", "La núvia balla amb el braç en alt, en blanc i negre"],
    [W + "IMG_7978.JPG", "boda-invitados-bailan", "Invitados bailando en la fiesta", "Convidats ballant a la festa"],
    [W + "IMG_7969.JPG", "boda-invitado-pista", "Un invitado baila con energía en la pista", "Un convidat balla amb energia a la pista"],
    [W + "IMG_7979.JPG", "boda-charla-ventana", "Una charla tranquila junto a la ventana", "Una xarrada tranquil·la al costat de la finestra"],
    [W + "IMG_7977.JPG", "boda-neon", "El letrero de neón de los novios durante la fiesta", "El rètol de neó dels nuvis durant la festa"],
    [W + "IMG_7976.JPG", "boda-billar", "Partida de billar durante la fiesta", "Partida de billar durant la festa"],
  ],
  conciertos: [
    [K + "12.1.png", "concierto-guitarra-bateria", "Guitarrista y batería en directo con luz verde", "Guitarrista i bateria en directe amb llum verda"],
    [K + "11.1.jpg", "concierto-cantante", "Cantante bajo los focos durante un concierto", "Cantant sota els focus durant un concert"],
    [K + "21.jpg", "concierto-cantante-guitarra", "Cantante con guitarra frente al micrófono", "Cantant amb guitarra davant del micròfon"],
    [K + "9.1.png", "concierto-bateria-bn", "Batería tocando en directo, en blanco y negro", "Bateria tocant en directe, en blanc i negre"],
    [K + "24.jpg", "concierto-brazo-alto", "Cantante con el brazo en alto en el escenario", "Cantant amb el braç en alt a l'escenari"],
    [K + "2.jpg", "concierto-guitarrista", "Guitarrista en penumbra durante el directo", "Guitarrista en penombra durant el directe"],
    [K + "15.jpg", "concierto-grupo", "Retrato del grupo después del concierto", "Retrat del grup després del concert"],
  ],
  fallas: [
    [L + "B14A8974.jpg", "fallas-abrazo", "La fallera mayor abrazada por las mujeres de su comisión", "La fallera major abraçada per les dones de la seua comissió"],
    [L + "B14A8941.jpg", "fallas-proclamacion", "Proclamación de la fallera mayor en el casal", "Proclamació de la fallera major al casal"],
    [L + "B14A8985.jpg", "fallas-recuerdo", "La fallera mayor recibe un recuerdo de la comisión", "La fallera major rep un record de la comissió"],
    [L + "B14A9067.jpg", "fallas-infantiles", "La fallera mayor con dos falleros infantiles", "La fallera major amb dos fallers infantils"],
    [L + "B14A9144.jpg", "fallas-dedicatoria", "Aplausos mientras la fallera mayor lee una dedicatoria", "Aplaudiments mentre la fallera major llig una dedicatòria"],
    [L + "B14A9158.jpg", "fallas-regalo", "Una amiga entrega un regalo a la fallera mayor", "Una amiga entrega un regal a la fallera major"],
  ],
};

// Todas las fotos, como objetos { archivo, slug, alt: { es, va }, seccion }
export const FOTOS = Object.entries(SECCIONES).flatMap(([seccion, lista]) =>
  lista.map(([archivo, slug, es, va]) => ({ archivo, slug, seccion, alt: { es, va } })),
);
export const foto = (slug) => {
  const f = FOTOS.find((x) => x.slug === slug);
  if (!f) throw new Error(`No existe la foto «${slug}» en content/fotos.mjs`);
  return f;
};

// Fotos de la portada.
// «cinta»: la galería infinita que fluye nada más entrar (la primera sale delante, en el centro).
// «seleccion»: las seis de «Una selección», por parejas (cada pareja es una fila).
export const PORTADA = {
  cinta: [
    "castells-levantan", "baloncesto-jugadora", "boda-novios-salida", "futbol-celebracion", "concierto-brazo-alto",
    "fallas-proclamacion", "baloncesto-bandeja", "boda-baile-bn", "castells-torre", "futbol-bengala",
    "concierto-guitarrista", "boda-ramo", "fallas-infantiles", "baloncesto-mirada", "castells-brazos-alto",
    "futbol-perfil", "boda-neon", "concierto-bateria-bn", "castells-enxaneta", "futbol-luz-grada",
    "boda-novia-puerta", "baloncesto-aficion",
  ],
  seleccion: ["futbol-abrazo-gol", "boda-petalos", "fallas-abrazo", "concierto-cantante", "castells-enxaneta", "baloncesto-tiro-libre"],
};

// Foto para compartir en redes (Open Graph, 1200 × 630) de cada grupo de páginas.
// Se recorta automáticamente por la zona con más interés.
export const OG = {
  general: "castells-levantan",
  deporte: "futbol-plantilla",
  bodas: "boda-petalos",
  conciertos: "concierto-guitarra-bateria",
  fallas: "fallas-abrazo",
};

// Logos de entidades (archivos en public/img/clientes, blanco sobre transparente).
export const CLIENTES = [
  ["save-the-children", "Save the Children"],
  ["liga-endesa", "Liga Endesa"],
  ["universidad-europea", "Universidad Europea"],
  ["mensajeros-de-la-paz", "Mensajeros de la Paz"],
  ["russafart", "Russafart"],
  ["fem-coliving", "FEM Coliving"],
];
