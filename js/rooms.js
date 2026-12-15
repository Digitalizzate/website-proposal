/* Datos de las habitaciones — fuente única para inicio, listado y ficha. */
const TARIFAS = {
  fee: 'Al reservar se cobra un fee de Q100 por gastos administrativos.',
  plans: [
    { id: '3h',    name: 'Hospedaje 3 horas',     price: 300, desc: 'Reserva por 3 horas consecutivas, todos los días entre las 06:00 y las 23:00. Eliges la hora de entrada dentro de ese rango.' },
    { id: 'noche', name: 'Hospedaje toda la noche', price: 350, desc: 'Válida desde las 20:00 hasta las 08:00 del día siguiente. Ideal para una noche completa de descanso y privacidad.' }
  ],
  notice: 'Todas las habitaciones manejan las mismas tarifas. La reserva debe realizarse con 24 horas de anticipación.'
};
const WA = '50230773346';

const ROOMS = [
  {
    slug: 'jacuzzi', name: 'Jacuzzi', kicker: 'Jacuzzi privado', mood: '#4fd1ff',
    short: 'Jacuzzi privado para relajarse en pareja con total privacidad.',
    title: 'Conoce nuestro Jacuzzi',
    long: 'Un espacio íntimo, moderno y cuidadosamente diseñado, donde la comodidad, la privacidad y un ambiente sofisticado se combinan para crear una experiencia de relajación absoluta. La habitación con jacuzzi privado transforma cada visita en un momento único: atención discreta, limpieza impecable y todos los detalles pensados para que solo te concentres en disfrutar.',
    hero: 'jacuzzi-4', cover: 'jacuzzi-1', inset: 'jacuzzi-3',
    images: ['jacuzzi-4','jacuzzi-1','jacuzzi-3','jacuzzi-5','jacuzzi-2'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['jacuzzi','Jacuzzi privado'],['bed','Cama matrimonial'],['palette','Temáticas distintas'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'pole-dance', name: 'Pole Dance', kicker: 'Pista y barra de pole', mood: '#9a6bff',
    short: 'Barra de pole dance, luces ultravioleta y techo con estrellas.',
    title: 'Una noche con escenario propio',
    long: 'Una habitación equipada con su propia pista y barra de pole dance, luces LED ultravioleta y un techo con estrellas y figuras. Un ambiente diferente, divertido y lleno de energía para vivir en pareja con total privacidad.',
    hero: 'pole-2', cover: 'pole-5', inset: 'pole-6',
    images: ['pole-2','pole-5','pole-1','pole-3','pole-6','pole-4','pole-7'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['pole','Pista con barra de pole dance'],['wifi','WiFi'],['sparkle','Luces LED ultravioleta'],['bed','Cama matrimonial'],['sparkle','Techo con estrellas y figuras'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'cama-redonda', name: 'Cama Redonda', kicker: 'Espejos y luz perimetral', mood: '#ff8ac2',
    short: 'Cama redonda con espejos alrededor y un ambiente acogedor.',
    title: 'La cama redonda, protagonista',
    long: 'Una base de cama redonda rodeada de espejos y luz perimetral, en un ambiente acogedor y cálido pensado para una experiencia única en pareja. Elegante, privada y distinta a todo lo que conoces.',
    hero: 'redonda-4', cover: 'redonda-6', inset: 'redonda-2',
    images: ['redonda-4','redonda-6','redonda-5','redonda-2','redonda-7','redonda-3','redonda-1'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['bed','Base de cama redonda'],['mirror','Espejos alrededor de la cama'],['swing','Columpio tántrico (a solicitud, hab. #7)'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'techo-panoramico', name: 'Techo Panorámico', kicker: 'Techo iluminado', mood: '#ffb454',
    short: 'Un techo iluminado que transforma la habitación en otro mundo.',
    title: 'Una habitación con cielo propio',
    long: 'La luz y la amplitud del espacio transforman cada momento en algo especial. Su techo iluminado aporta una sensación única de libertad y exclusividad, combinada con una ambientación moderna, privacidad total y un entorno cómodo. Para quienes buscan una noche diferente, llena de sensaciones y tranquilidad.',
    hero: 'techo-4', cover: 'techo-2', inset: 'techo-5',
    images: ['techo-4','techo-2','techo-3','techo-5','techo-6','techo-1'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['roof','Techo iluminado con tema erótico'],['bed','Cama matrimonial'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'sillon-tantrico', name: 'Sillón Tántrico', kicker: 'Sillón curvo + guía de poses', mood: '#ff4d5e',
    short: 'Sillón curvo tántrico en un ambiente privado, cómodo y elegante.',
    title: 'Diseño pensado para el placer',
    long: 'Una habitación con sillón curvo tántrico en un ambiente privado, cómodo y elegante. Incluye un instructivo con poses para aprovechar el sillón al máximo. Discreción, estilo y un toque de atrevimiento.',
    hero: 'sillon-2', cover: 'sillon-5', inset: 'sillon-1',
    images: ['sillon-2','sillon-5','sillon-1','sillon-4','sillon-3','sillon-6'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['sofa','Sillón curvo tántrico'],['book','Instructivo con poses'],['bed','Cama matrimonial'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  },
  {
    slug: 'mini-suites', name: 'Mini Suites', kicker: 'Confort y privacidad', mood: '#4d7cff',
    short: 'Cómodas y privadas, ideales para una estancia relajada en pareja.',
    title: 'El lugar perfecto para desconectarte',
    long: 'Pensadas para quienes buscan una estancia cómoda, tranquila y privada. Su diseño funcional y acogedor crea un ambiente ideal para relajarse. Con espacios amplios, ambientación agradable y atención discreta, son perfectas tanto para una escapada corta como para pasar la noche completa.',
    hero: 'mini-2', cover: 'mini-3', inset: 'mini-5',
    images: ['mini-2','mini-3','mini-1','mini-4','mini-5'],
    amenities: [['ac','Aire acondicionado'],['tv','TV smart'],['stream','Streamings'],['bath','Baño completo'],['shower','Ducha con agua caliente'],['wifi','WiFi'],['bed','Cama matrimonial'],['palette','Temáticas distintas'],['pillow','Sex pillow (a solicitud)'],['dryer','Secadora de pelo (a solicitud)']]
  }
];

const PACKAGES = [
  { id: 'aniversario', name: 'Paquete Aniversario', price: 300, img: 'paquete-aniversario', text: 'Noche elegante, decoración creada para celebrar su historia.' },
  { id: 'cumpleanos',  name: 'Paquete Cumpleaños',  price: 300, img: 'paquete-cumple',      text: 'Celebración diferente para disfrutar una fecha especial.' },
  { id: 'romantico',   name: 'Paquete Romántico',   price: 300, img: 'paquete-romantico',   text: 'Espacio íntimo creado para emociones intensas.' }
];
