/* Datos de las habitaciones — fuente única para inicio, listado y ficha. */
const TARIFAS = {
  fee: 'Al reservar se cobra un fee de Q100 por gastos administrativos.',
  plans: [
    { id: '3h',    name: 'Hospedaje 3 horas',     price: 300, desc: 'Reserva por 3 horas consecutivas, todos los días entre las 06:00 y las 23:00. Eliges la hora de entrada dentro de ese rango.' },
    { id: 'noche', name: 'Hospedaje toda la noche', price: 350, desc: 'Válida desde las 20:00 hasta las 08:00 del día siguiente. Ideal para una noche completa de descanso y privacidad.' }
  ],
  notice: 'Todas las habitaciones manejan las mismas tarifas.'
};
const WA = '50230773346';

const ROOMS = [
  {
    slug: 'jacuzzi', prodShort: 'Habitación equipada con jacuzzi privado, ideal para relajarse y disfrutar de una experiencia íntima, cómoda y totalmente privada.', tab: 'Disfruta de una habitación con jacuzzi privado diseñada para ofrecer relajación, confort y discreción, perfecta para desconectar de la rutina, celebrar una ocasión especial o simplemente vivir una experiencia diferente en un ambiente cómodo, limpio y cuidadosamente preparado.', full: 'Jacuzzi', name: 'Jacuzzi', kicker: 'Jacuzzi privado', mood: '#4fd1ff',
    short: 'Habitación con jacuzzi privado, ideal para relajarte y disfrutar en pareja con total privacidad.',
    title: 'Conoce nuestro Jacuzzi',
    long: 'En Autohotel Balmoral ofrecemos un espacio íntimo, moderno y cuidadosamente diseñado para disfrutar en pareja, donde la comodidad, la privacidad y un ambiente sofisticado se combinan para crear una experiencia de relajación absoluta. La habitación con jacuzzi privado transforma cada visita en un momento único, ideal para desconectarse de la rutina y compartir una noche especial, con atención discreta, limpieza impecable y todos los detalles pensados para que solo te concentres en disfrutar.',
    hero: 'jacuzzi-4', cover: 'jacuzzi-1', inset: 'jacuzzi-3',
    images: ['jacuzzi-4','jacuzzi-1','jacuzzi-3','jacuzzi-5','jacuzzi-2'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['jacuzzi','Jacuzzi privado'],['bed','Cama matrimonial'],['palette','Temáticas distintas'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'pole-dance', tab: 'Nuestra habitación con barra de pole dance en autohotel Balmoral ofrece un espacio moderno y privado para quienes buscan una experiencia distinta. Diseñada para disfrutar en pareja, combina comodidad, privacidad y un ambiente original que invita a salir de la rutina, ideal para vivir una estancia especial en un entorno seguro y discreto.', full: 'Pole Dance', name: 'Pole Dance', kicker: 'Pista y barra de pole', mood: '#9a6bff',
    short: 'Habitación equipada con barra de pole dance para una experiencia diferente y divertida en pareja.',
    title: '¡Vive una experiencia intensa y diferente en Autohotel Balmoral!',
    long: 'En Autohotel Balmoral creamos espacios pensados para romper la rutina y vivir experiencias fuera de lo común. La Habitación Pole Dance está diseñada para parejas que buscan diversión, conexión y un ambiente atrevido en total privacidad. Equipada con barra de pole dance, iluminación ambiental y una atmósfera moderna y sofisticada, esta habitación invita a explorar, jugar y disfrutar sin prisas. Ideal para celebrar una ocasión especial o simplemente dejarse llevar por una experiencia íntima, diferente y memorable en un entorno cómodo, limpio y discreto.',
    hero: 'pole-2', cover: 'pole-5', inset: 'pole-6',
    images: ['pole-2','pole-5','pole-1','pole-3','pole-6','pole-4','pole-7'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['pole','Pista con barra de pole dance'],['wifi','WiFi'],['sparkle','Luces LED ultravioleta'],['bed','Cama matrimonial'],['sparkle','Techo con estrellas y figuras'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'cama-redonda', tab: 'La habitación con cama redonda de autohotel Balmoral destaca por su diseño diferente y confortable, pensada para quienes buscan algo fuera de lo tradicional. Su ambiente íntimo y privado crea el escenario perfecto para compartir una estancia especial, disfrutar con tranquilidad y vivir una experiencia distinta en pareja.', full: 'Cama Redonda', name: 'Cama Redonda', kicker: 'Espejos y luz perimetral', mood: '#ff8ac2',
    short: 'Habitación con cama redonda y ambiente acogedor para una experiencia única en pareja.',
    title: '¡Descubre una forma diferente de disfrutar en Autohotel Balmoral!',
    long: 'En Autohotel Balmoral diseñamos cada espacio para crear experiencias únicas en pareja. La Habitación Cama Redonda ofrece un ambiente elegante, cómodo y sugerente, ideal para quienes buscan salir de lo tradicional y vivir una noche especial. Su cama redonda se convierte en el centro de la experiencia, acompañada de una iluminación cálida y una ambientación pensada para el descanso, la conexión y la intimidad. Es perfecta para celebrar una ocasión especial o simplemente disfrutar de un momento diferente en un entorno privado, limpio y con atención discreta.',
    hero: 'redonda-4', cover: 'redonda-6', inset: 'redonda-2',
    images: ['redonda-4','redonda-6','redonda-5','redonda-2','redonda-7','redonda-3','redonda-1'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['bed','Base de cama redonda'],['mirror','Espejos alrededor de la cama'],['swing','Columpio tántrico (a solicitud, hab. #7)'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'techo-panoramico', tab: 'La habitación con techo panorámico en autohotel Balmoral ofrece un ambiente exclusivo que transforma cada estancia en una experiencia especial. Su diseño permite disfrutar de una atmósfera distinta, ideal para relajarse, compartir en pareja y vivir un momento único en un espacio privado, cómodo y cuidadosamente preparado.', full: 'Techo Panorámico', name: 'Techo Panorámico', kicker: 'Techo iluminado', mood: '#ffb454',
    short: 'Habitación con techo panorámico para una experiencia exclusiva y diferente.',
    title: 'Disfruta una habitación exclusiva con techo panorámico',
    long: 'En Autohotel Balmoral creamos espacios pensados para sorprender y desconectar de la rutina. La Habitación Techo Panorámico ofrece una experiencia íntima y relajante, donde la luz y la amplitud del espacio transforman cada momento en algo especial. Su techo panorámico aporta una sensación única de libertad y exclusividad, combinada con una ambientación moderna, privacidad total y un entorno cómodo diseñado para disfrutar en pareja. Es la elección ideal para quienes buscan una noche diferente, llena de sensaciones y tranquilidad en un ambiente discreto y elegante.',
    hero: 'techo-4', cover: 'techo-2', inset: 'techo-5',
    images: ['techo-4','techo-2','techo-3','techo-5','techo-6','techo-1'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['roof','Techo iluminado con tema erótico'],['bed','Cama matrimonial'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'sillon-tantrico', tab: 'Nuestra habitación con sillón tántrico en autohotel Balmoral está pensada para ofrecer una experiencia diferente en un entorno íntimo y discreto. El espacio combina comodidad, diseño especial y privacidad, creando un ambiente ideal para disfrutar en pareja y vivir una estancia distinta con total tranquilidad.', full: 'Sillón Tántrico', name: 'Sillón Tántrico', kicker: 'Sillón curvo + guía de poses', mood: '#ff4d5e',
    short: 'Habitación con sillón tántrico en un ambiente privado, cómodo y elegante.',
    title: 'Descubre nuestra habitación con sillón tántrico',
    long: 'En Autohotel Balmoral diseñamos espacios pensados para vivir experiencias únicas en pareja. La Habitación con Sillón Tántrico ofrece un ambiente privado, cómodo y especial, ideal para quienes buscan salir de la rutina y disfrutar de un momento diferente. Su sillón tántrico se integra en una ambientación cuidada, con iluminación suave y total privacidad, creando el escenario perfecto para relajarse, compartir y vivir una estancia distinta en un entorno limpio, seguro y con atención discreta.',
    hero: 'sillon-2', cover: 'sillon-5', inset: 'sillon-1',
    images: ['sillon-2','sillon-5','sillon-1','sillon-4','sillon-3','sillon-6'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['sofa','Sillón curvo tántrico'],['book','Instructivo con poses'],['bed','Cama matrimonial'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'mini-suites', tab: 'Las mini suites de autohotel Balmoral ofrecen un espacio amplio, cómodo y privado para disfrutar de una estancia agradable en pareja. Diseñadas para brindar confort y discreción, son ideales tanto para una escapada corta como para pasar la noche completa en un ambiente tranquilo y bien equipado.', full: 'Mini Suites', name: 'Mini Suites', kicker: 'Confort y privacidad', mood: '#4d7cff',
    short: 'Mini suites cómodas y privadas, ideales para una estancia relajada en pareja.',
    title: 'El lugar perfecto para desconectarte y disfrutar en pareja',
    long: 'Las Mini Suites de Autohotel Balmoral están pensadas para quienes buscan una estancia cómoda, tranquila y privada. Su diseño funcional y acogedor crea un ambiente ideal para relajarse y disfrutar de un momento especial en pareja. Con espacios amplios, ambientación agradable y atención discreta, nuestras mini suites son perfectas tanto para una escapada corta como para pasar la noche completa, ofreciendo confort, privacidad y una experiencia agradable en todo momento.',
    hero: 'mini-2', cover: 'mini-3', inset: 'mini-5',
    images: ['mini-2','mini-3','mini-1','mini-4','mini-5'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['bed','Cama matrimonial'],['palette','Temáticas distintas'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  }
];

const PACKAGES = [
  { id: 'aniversario', name: 'Paquete Aniversario', price: 300, img: 'paquete-aniversario', text: 'Noche elegante, decoración creada para celebrar su historia.',
    title: '¡Celebra tu aniversario en autohotel Balmoral!',
    long: ['En autohotel Balmoral sabemos que los aniversarios son momentos únicos que merecen celebrarse en un ambiente íntimo y especial. Nuestro Paquete Aniversario está diseñado para disfrutar en pareja, combinando privacidad, comodidad y una atmósfera romántica pensada para reconectar y celebrar el amor.', 'La habitación se prepara con una decoración sobria y elegante que incluye globos y serpentinas, ramo de rosas, globo metálico y banner de Feliz Aniversario. El jacuzzi con burbujas y la botella de vino espumante completan la experiencia, creando el escenario perfecto para una celebración inolvidable.'],
    includes: [['sparkle', 'Globos y serpentinas'], ['sparkle', 'Ramo de rosas'], ['sparkle', 'Globo metálico'], ['sparkle', 'Banner de Feliz Aniversario'], ['jacuzzi', 'Jacuzzi con burbujas'], ['wine', 'Botella de vino espumante']],
    images: ['paquete-aniversario', 'paquete-aniversario-2', 'paquete-aniversario-3', 'paquete-aniversario-4', 'paquete-aniversario-5', 'paquete-aniversario-6'], video: 'assets/video/paquete-aniversario.mp4', poster: 'assets/video/paquete-aniversario.jpg' },
  { id: 'cumpleanos', name: 'Paquete Cumpleaños', price: 300, img: 'paquete-cumple', text: 'Celebración diferente para disfrutar una fecha especial.',
    title: '¡Celebra tu cumpleaños en Autohotel Balmoral!',
    long: ['En Autohotel Balmoral sabemos que un cumpleaños es un momento especial que merece una celebración diferente. Nuestro Paquete de Cumpleaños transforma la habitación en un ambiente festivo e íntimo, con decoración de globos y serpentinas, un pastel listo para disfrutar, letras con globos, un globo metálico y un hermoso ramo de rosas que añade un detalle elegante. Además, las burbujas en el jacuzzi crean el escenario perfecto para relajarse y disfrutar la ocasión.', 'Cada celebración se vive con total privacidad, limpieza impecable y atención discreta, para que solo te concentres en disfrutar el momento. Ya sea una sorpresa romántica, un escape divertido o una experiencia diferente en pareja, Autohotel Balmoral convierte tu cumpleaños en una noche inolvidable.'],
    includes: [['sparkle', 'Decoración de globos y serpentinas'], ['sparkle', 'Pastel'], ['sparkle', 'Letras con globos'], ['sparkle', 'Globo metálico'], ['sparkle', 'Ramo de rosas'], ['jacuzzi', 'Burbujas en el jacuzzi']],
    images: ['paquete-cumple', 'paquete-cumple-2', 'paquete-cumple-3', 'paquete-cumple-4', 'paquete-cumple-5'], video: 'assets/video/paquete-cumpleanos.mp4', poster: 'assets/video/paquete-cumpleanos.jpg' },
  { id: 'romantico', name: 'Paquete Romántico', price: 300, img: 'paquete-romantico', text: 'Espacio íntimo creado para emociones intensas.',
    title: '¡Vive un momento romántico en autohotel Balmoral!',
    long: ['En autohotel Balmoral creemos que el romance se vive mejor en un espacio íntimo, privado y cuidadosamente preparado. El Paquete Romántico está diseñado para sorprender, conectar y disfrutar de una experiencia especial en pareja, lejos de la rutina.', 'La habitación se ambienta con pétalos y velas que crean un entorno cálido y envolvente. El jacuzzi con burbujas, el ramo de rosas, la botella de vino espumante y las fresas con chocolate completan una experiencia pensada para despertar los sentidos y convertir la noche en un recuerdo inolvidable.'],
    includes: [['sparkle', 'Pétalos y velas'], ['jacuzzi', 'Jacuzzi con burbujas'], ['sparkle', 'Ramo de rosas'], ['wine', 'Botella de vino espumante'], ['sparkle', 'Fresas con chocolate']],
    images: ['paquete-romantico', 'petalos-1', 'petalos-2', 'cena-romantica', 'paquete-romantico-2', 'paquete-romantico-3', 'paquete-romantico-4', 'paquete-romantico-5', 'paquete-romantico-6'], video: 'assets/video/paquete-romantico.mp4', poster: 'assets/video/paquete-romantico.jpg' }
];

/* Productos de reserva: cada habitación genera dos (3 horas y nocturna), como en WooCommerce */
const SERVICES = [['Kit Caliente', 165], ['Kit Juguetes En La Oscuridad', 50], ['Kit Te Lo Advertí', 70], ['Kit Tírame La Soga', 45], ['Paquete Aniversario', 300], ['Paquete Cumpleaños', 300], ['Paquete Romántico', 300]];
const ONLINE_FEE = 100;

/* Menú (Menu-Balmoral.pdf) */
const MENU = [
  { cat: 'Comidas', items: [
    { name: 'Pechuguitas de pollo', note: 'Con papas fritas y gaseosa', price: 'Q60' },
    { name: 'Pollo agridulce', note: 'Con papas fritas y gaseosa', price: 'Q60' },
    { name: 'Hamburguesa', note: 'Salsa de la casa', price: 'Q60' },
    { name: 'Hamburguesa', note: 'Salsa Honey BBQ', price: 'Q60' },
    { name: 'Sándwich', note: 'Salsa Honey BBQ', price: 'Q50' },
    { name: 'Nachos', note: '', price: 'Q25' } ] },
  { cat: 'Bebidas', items: [
    { name: 'Agua pura Salvavidas', note: '', price: 'Q10 c/u' },
    { name: 'Gaseosas', note: '', price: 'Q15 c/u' },
    { name: 'Té frío', note: 'Diferentes sabores', price: 'Q20 c/u' },
    { name: 'Gatorade', note: 'Diferentes sabores', price: 'Q20 c/u' },
    { name: 'V8 preparado', note: '', price: 'Q15 c/u' },
    { name: 'Cervezas nacionales', note: 'Gallo, Cabro, Corona, etc.', price: 'Q30 c/u' },
    { name: 'Chispudas Quetzaltecas', note: 'Diferentes sabores', price: 'Q25 c/u' },
    { name: 'Octavos Quetzalteca', note: 'Diferentes sabores', price: 'Q25 c/u' } ] },
  { cat: 'Complementos', items: [
    { name: 'Dúo pack Trojan', note: 'Condones', price: 'Q30' },
    { name: 'Dúo pack Vive', note: 'Condones', price: 'Q20' } ] }
];
