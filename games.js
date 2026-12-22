/**
 * ==========================================================================
 * ZONA DIGITAL - BASE DE DATOS DE JUEGOS (games.js)
 * ==========================================================================
 * 
 * ¡Hola Bruno! Este archivo contiene la lista de todos los juegos de tu catálogo.
 * Para agregar un juego nuevo, cambiar un precio o cambiar una imagen, sólo tenés
 * que editar los datos que ves a continuación siguiendo el mismo formato.
 * 
 * CAMPOS DE CADA JUEGO:
 * - id: Número único para identificar el juego (1, 2, 3...)
 * - title: Nombre del juego.
 * - platforms: Plataformas disponibles. Puede ser ["PS4"], ["PS5"] o ["PS4", "PS5"].
 * - category: Categoría principal ("accion", "deportes", "aventura", "terror", "lucha", etc.).
 * - pricePrimary: Precio en Pesos para Cuenta Primaria (Jugás desde tu usuario personal).
 * - priceSecondary: Precio en Pesos para Cuenta Secundaria (Jugás desde la cuenta entregada).
 * - isOffer: true si está en oferta, false si es precio regular.
 * - oldPricePrimary: Precio tachado anterior (sólo si isOffer es true).
 * - discount: Porcentaje de descuento (ej: "-35%").
 * - image: Ruta de la foto local (ej: "cod m3 3.jpg") o enlace web a la portada.
 * - description: Breve descripción de la historia o de qué trata el juego.
 * - genre: Géneros (ej: "Acción / Disparos / Multijugador").
 * - languages: Idiomas disponibles (Audio y textos).
 * - size: Espacio en disco aproximado que ocupa la descarga.
 * - inStock: true si hay stock disponible, false si está agotado.
 * - isFeatured: true para que aparezca también en la sección de Destacados.
 * ==========================================================================
 */

let GAMES_DATA = [
    {
        "id": 1000,
        "title": "Grand Theft Auto VI",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 72000,
        "priceSecondary": 50000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "pricePrimaryUltimate": 92000,
        "priceSecondaryUltimate": 60000,
        "editions": {
            "standard": {
                "name": "Standard Edition",
                "pricePrimary": 72000,
                "priceSecondary": 50000
            },
            "ultimate": {
                "name": "Ultimate Edition",
                "pricePrimary": 92000,
                "priceSecondary": 60000
            }
        },
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "gta6-rockstar-official.jpg",
        "description": "Grand Theft Auto VI pone rumbo al estado de Leonida, hogar de las calles bañadas por el neón de Vice City y sus alrededores, en la evolución más grande e inmersiva de la serie Grand Theft Auto hasta la fecha. Elegí entre Standard Edition o Ultimate Edition y tu tipo de cuenta preferida.",
        "genre": "Acción / Mundo Abierto / Aventura",
        "languages": "Español Latino, Inglés",
        "size": "Aprox. 150 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 1,
        "title": "EA SPORTS FC 27",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": 40000,
        "priceSecondaryPS4": 35000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "fc 27sta.avif",
        "description": "La nueva era del fútbol digital ha llegado. Modos de juego renovados, gráficos next-gen y todas las ligas oficiales del mundo. PS4: Primaria $40.000 / Secundaria $35.000 | PS5: Primaria $55.000 / Secundaria $35.000.",
        "genre": "Deportes / Fútbol / Competitivo online",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "fc 27sta.avif",
                "id": "1__standard"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 47000,
                "priceSecondary": 33800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202607/2322/78e0ba12f88a79c454b6b17d1638f2ae0b2943f1dbc98a17.png",
                "id": "1__ultimate"
            }
        ]
    },
    {
        "id": 2,
        "title": "EA SPORTS FC 26",
        "platforms": [
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 16500,
        "priceSecondary": 0,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "fc 26.jpg",
        "description": "Viví la máxima pasión del fútbol en PlayStation 5. Nuevas dinámicas de juego, gráficos next-gen hiperrealistas, licencias oficiales y modos competitivos online. (Nota: Versión PS4 sin stock; disponible únicamente en PS5 Cuenta Primaria).",
        "genre": "Deportes / Fútbol / Competitivo online",
        "languages": "Español (Relatos oficiales), Inglés",
        "size": "Aprox. 58 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 563,
        "title": "EA SPORTS FC 25",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 14500,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 14500,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "fc25.jpg",
        "description": "Viví el fútbol de nueva generación con Rush 5v5, FC IQ táctico renovado y todas las licencias oficiales en PS4 y PS5.",
        "genre": "Deportes / Fútbol / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 55 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 3,
        "title": "Call of Duty: Modern Warfare III",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 24500,
        "priceSecondary": 14900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "cod m3 3.jpg",
        "description": "En la secuela directa de Modern Warfare II, el Capitán Price y la Fuerza Operativa 141 se enfrentan al criminal de guerra Vladimir Makarov. Incluye campaña cinemática, multijugador renovado y modo Zombis en mundo abierto.",
        "genre": "Acción / Disparos en primera persona / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 140 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 5,
        "title": "Marvel's Spider-Man 2",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29500,
        "priceSecondary": 18500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "spiderman2.jpg",
        "description": "Los Spider-Men Peter Parker y Miles Morales regresan en una aventura épica. Balancéate, salta y utiliza las nuevas alas de telaraña para recorrer la Nueva York de Marvel y enfrentarte al temible Venom y a Kraven el Cazador.",
        "genre": "Acción / Superhéroes / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 98 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29500,
                "priceSecondary": 18500,
                "image": "spiderman2.jpg",
                "id": "5__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 38000,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/1301/bf9002aa05ee78610179d978eb5f1cb877cfd81828507f33.png",
                "id": "5__digital_deluxe"
            }
        ]
    },
    {
        "id": 6,
        "title": "Grand Theft Auto V",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 17500,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "gta 5.jpg",
        "description": "Vive la historia de Michael, Franklin y Trevor en Los Santos y el condado de Blaine. Incluye acceso completo a Grand Theft Auto Online con todas las actualizaciones y golpes.",
        "genre": "Acción / Mundo Abierto / Multijugador",
        "languages": "Voces en Inglés, Textos en Español",
        "size": "Aprox. 95 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9500,
                "image": "gta 5.jpg",
                "id": "6__standard"
            },
            {
                "id": "6__great_white_shark_ps5",
                "key": "great_white_shark_ps5",
                "name": "Great White Shark Bundle (PS5)",
                "pricePrimary": 25900,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/0815/f89463273ffb99f1c4030315c4fdddcdc01535223a80721c.png"
            }
        ]
    },
    {
        "id": 7,
        "title": "God of War Ragnarök",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 29900,
        "priceSecondary": 17300,
        "pricePrimaryPS4": 25100,
        "priceSecondaryPS4": 14600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "gow-ragnarok.jpg",
        "description": "Kratos y Atreus deben viajar a cada uno de los Nueve Reinos en busca de respuestas mientras las fuerzas asgardianas se preparan para la batalla profetizada que acabará con el mundo.",
        "genre": "Acción / Aventura / Mitología nórdica",
        "languages": "Español, Inglés",
        "size": "Aprox. 84 GB en PS5 / 106 GB en PS4",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 8,
        "title": "Dragon Ball: Sparking! ZERO",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2216/cbb03393f0ab1149f2b89a8194ce19e596a24fa5bec6526a.png",
        "description": "El sucesor legendario de la saga Budokai Tenkaichi. Batallas tridimensionales con más de 180 guerreros con poderes destructivos, transformaciones en tiempo real y gráficos de última generación.",
        "genre": "Lucha / Anime / Competitivo",
        "languages": "Voces en Japonés e Inglés, Textos en Español",
        "size": "Aprox. 30 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2216/cbb03393f0ab1149f2b89a8194ce19e596a24fa5bec6526a.png",
                "id": "8__standard"
            },
            {
                "id": "8__legendary",
                "key": "legendary",
                "name": "Legendary Edition",
                "pricePrimary": 71600,
                "priceSecondary": 41500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/2422/2d17d481310a0b5d110d0533aea79988ce05e3cb930775b4.png"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 9,
        "title": "Mortal Kombat 1",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 9300,
        "priceSecondary": 5400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mk1.jpg",
        "description": "Descubre un renacido universo de Mortal Kombat creado por el Dios del Fuego Liu Kang. Nueva jugabilidad con el sistema de Kameos, fatalities brutales y modo historia cinematográfico.",
        "genre": "Lucha / Peleas / Gore",
        "languages": "Español, Inglés",
        "size": "Aprox. 110 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 10,
        "title": "The Last of Us Parte I Remake",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "tlou-part1.jpg",
        "description": "Revive la emotiva narración y los inolvidables personajes de la aventura de Joel y Ellie. Reconstruido desde cero para PlayStation 5 con mecánicas mejoradas y fidelidad visual asombrosa.",
        "genre": "Aventura / Supervivencia / Historia profunda",
        "languages": "Español, Inglés",
        "size": "Aprox. 79 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 11,
        "title": "Elden Ring: Shadow of the Erdtree Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 39000,
        "priceSecondary": 22600,
        "pricePrimaryPS4": 39000,
        "priceSecondaryPS4": 22600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/0817/d5e8b643b2699b03423d721de1f7359b3203c9dbe7e9795e.png",
        "description": "El aclamado juego del año (GOTY) de FromSoftware. Un vasto mundo de fantasía oscura lleno de misterios, mazmorras implacables y libertad absoluta de exploración y combate.",
        "genre": "Rol de Acción (RPG) / Souls-like / Fantasía",
        "languages": "Voces en Inglés, Textos en Español",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 12,
        "title": "Resident Evil 4 Remake",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "re4-remake.jpg",
        "description": "Han pasado 6 años desde el desastre biológico en Raccoon City. El agente Leon S. Kennedy es enviado a rescatar a la hija secuestrada del presidente en una apartada villa europea repleta de peligros.",
        "genre": "Terror de supervivencia / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 68 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 13,
        "title": "Hogwarts Legacy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 8800,
        "priceSecondary": 5100,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "hogwarts-legacy.jpg",
        "description": "Experimenta la vida como estudiante de Hogwarts en el siglo XIX. Aprende hechizos, elabora pociones, domestica bestias mágicas y desvela un secreto ancestral que amenaza al mundo mágico.",
        "genre": "Rol de Acción / Mundo Abierto / Magia",
        "languages": "Español, Inglés",
        "size": "Aprox. 80 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 14,
        "title": "Red Dead Redemption 2",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "red dead 3.jpg",
        "description": "La obra maestra de Rockstar Games. En 1899, el fin de la era del salvaje oeste ha comenzado. Arthur Morgan y la banda de Van der Linde se ven obligados a huir para sobrevivir.",
        "genre": "Mundo Abierto / Aventura / Western",
        "languages": "Voces en Inglés, Textos en Español",
        "size": "Aprox. 110 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 15,
        "title": "Marvel's Spider-Man: Game of the Year Edition",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 8700,
        "priceSecondary": 5000,
        "pricePrimaryPS4": 8700,
        "priceSecondaryPS4": 5000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "spidermanps4.webp",
        "description": "Viví la experiencia definitiva de Marvel's Spider-Man con la edición Game of the Year. Incluye el juego completo y los tres capítulos descargables de 'La Ciudad que Nunca Duerme'. Recorré las calles de Nueva York y enfrentate a icónicos villanos.",
        "genre": "Acción / Aventura / Superhéroes / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 53 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 16,
        "title": "It Takes Two",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "it takes two.jpg",
        "description": "Embarcate en la aventura cooperativa más aclamada, ganadora del Juego del Año (GOTY). Jugá en pareja como Cody y May en una travesía inolvidable llena de desafíos interactivos, plataformas y pura diversión de a dos.",
        "genre": "Aventura / Cooperativo / Plataformas",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 17,
        "title": "Resident Evil: Raccoon City Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 14310,
        "priceSecondary": 10300,
        "pricePrimaryPS4": 14310,
        "priceSecondaryPS4": 10300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "resident evilkl.webp",
        "description": "Dos clásicos del survival horror completamente reimaginados: incluye Resident Evil 2 y Resident Evil 3 con gráficos next-gen y jugabilidad moderna, además del modo multijugador online Resident Evil Resistance. Sobreviví a la pesadilla biológica y enfrentate al implacable Némesis.",
        "genre": "Terror de supervivencia / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 18,
        "title": "Uncharted 4: A Thief's End",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "uncharted4.jpg",
        "description": "Acompañá a Nathan Drake en su última aventura en busca de un tesoro legendario. Explorá paisajes exóticos, resolvé acertijos y enfrentate a enemigos en una historia épica de acción y aventura.",
        "genre": "Aventura / Acción / Tercera persona",
        "languages": "Español, Inglés",
        "size": "Aprox. 55 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 19,
        "title": "Plants vs. Zombies: Garden Warfare",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7600,
        "priceSecondary": 5500,
        "pricePrimaryPS4": 7600,
        "priceSecondaryPS4": 5500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "plantas vs zombiesgw.avif",
        "description": "��La batalla por los suburbios alcanza nuevas alturas! Elegí tu bando entre plantas y zombis en este divertido y dinámico shooter en tercera persona con multijugador cooperativo y competitivo.",
        "genre": "Acción / Disparos en tercera persona / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 15 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 20,
        "title": "Batman: Arkham Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "batman collectiobn.jpg",
        "description": "La trilogía definitiva del Caballero de la Noche desarrollada por Rocksteady: incluye Batman: Arkham Asylum, Batman: Arkham City y Batman: Arkham Knight, con todos los contenidos descargables y mejoras.",
        "genre": "Acción / Aventura / Superhéroes / Sigilo",
        "languages": "Español, Inglés",
        "size": "Aprox. 75 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 21,
        "title": "A Way Out",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 7500,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7500,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "a way out.jpg",
        "description": "Una experiencia cooperativa única diseñada exclusivamente para dos jugadores. Seguí la historia de Leo y Vincent en su escape de prisión y su vida como fugitivos en una aventura cinematográfica inolvidable.",
        "genre": "Aventura / Cooperativo / Acción",
        "languages": "Voces en Inglés, Textos en Español",
        "size": "Aprox. 22 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 22,
        "title": "Mortal Kombat XL",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8500,
        "priceSecondary": 6000,
        "pricePrimaryPS4": 8500,
        "priceSecondaryPS4": 6000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mkxl.webp",
        "description": "La edición definitiva del aclamado juego de peleas. Incluye el juego completo junto con todos los personajes de los Kombat Pack 1 y 2 (como Alien, Predator, Leatherface y Jason Voorhees), nuevos trajes y fatalities brutales.",
        "genre": "Lucha / Peleas / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 42 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 23,
        "title": "Assetto Corsa Competizione",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 6996,
        "priceSecondary": 5000,
        "pricePrimaryPS4": 6996,
        "priceSecondaryPS4": 5000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "asseto corzacpm.jpg",
        "description": "El simulador oficial de carreras de GT World Challenge. Viví el máximo realismo al volante con físicas avanzadas, clima dinámico y todos los circuitos y autos oficiales de GT3 y GT4.",
        "genre": "Carreras / Simulación / Deportes",
        "languages": "Español, Inglés",
        "size": "Aprox. 40 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 24,
        "title": "Metro Saga Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8162,
        "priceSecondary": 5900,
        "pricePrimaryPS4": 8162,
        "priceSecondaryPS4": 5900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "Paquetesagame.jpg",
        "description": "El viaje definitivo a través de los túneles del metro y la superficie de una Rusia postapocalíptica. Incluye las tres entregas maestras: Metro 2033 Redux, Metro: Last Light Redux y Metro Exodus Gold Edition con todos sus DLCs.",
        "genre": "Acción / Disparos / Survival Horror",
        "languages": "Español, Inglés",
        "size": "Aprox. 70 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 25,
        "title": "Dragon Ball Xenoverse 2 Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 12000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 12000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "dragon ballxeno2de.avif",
        "description": "Convertite en el guerrero definitivo del universo Dragon Ball. Creá tu propio personaje, viajá en el tiempo para reescribir batallas épicas y enfrentate a los villanos más poderosos junto a Goku, Vegeta y todos tus héroes favoritos.",
        "genre": "Lucha / Acción / RPG",
        "languages": "Español, Inglés, Japonés",
        "size": "Aprox. 20 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 26,
        "title": "Battlefield 6",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 18800,
        "priceSecondary": 10900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "battle6.avif",
        "description": "La guerra a gran escala regresa con el siguiente capítulo de la legendaria saga Battlefield. Combates masivos de 128 jugadores, destrucción ambiental total, vehículos de tierra, mar y aire. La experiencia bélica más épica e inmersiva jamás creada.",
        "genre": "Acción / Disparos / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 90 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 27,
        "title": "Grand Theft Auto: The Trilogy – Definitive Edition",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 20800,
        "priceSecondary": 12100,
        "pricePrimaryPS4": 20800,
        "priceSecondaryPS4": 12100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "gtatrilo.jpg",
        "description": "Tres leyendas en una sola colección. Revivílas clásicas aventuras de GTA III, Vice City y San Andreas con gráficos completamente remasterizados, controles modernos y todas las mejoras visuales que estas obras maestras se merecen.",
        "genre": "Acción / Mundo Abierto / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 28,
        "title": "Fallout 4",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "fallaout 4.jpg",
        "description": "En el año 2287, despertás 210 años después de una guerra nuclear devastadora. Salís del Refugio 111 para buscar a tu hijo perdido en las ruinas de Boston. Un mundo postapocalíptico inmenso te espera: construí asentamientos, tomá decisiones morales y sobreviví en el páramo.",
        "genre": "RPG / Acción / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 35 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 29,
        "title": "Resident Evil 9",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 48000,
        "priceSecondary": 30000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "resievil9.webp",
        "description": "La saga de terror más aclamada del mundo regresa con una nueva entrega que te pondrá los pelos de punta. Survive el horror más intenso jamás creado con gráficos next-gen, atmósferas opresivas y una historia que te dejará sin aliento.",
        "genre": "Terror / Survival Horror / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 55 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 30,
        "title": "UFC 4 Deluxe Edition",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "deportes",
        "pricePrimary": 15000,
        "priceSecondary": 10000,
        "pricePrimaryPS4": 25000,
        "priceSecondaryPS4": 15000,
        "isOffer": true,
        "oldPricePrimary": 45000,
        "discount": null,
        "image": "ufc 4 delu.avif",
        "description": "Convertite en el luchador definitivo de las artes marciales mixtas. Edición Deluxe con todos los contenidos adicionales: luchadores especiales, modos exclusivos y toda la acción brutal del octágono de la UFC.",
        "genre": "Deportes / Lucha / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 31,
        "title": "Assassin's Creed Valhalla",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "assasimvalha.jpg",
        "description": "Convertite en Eivor, un legendario guerrero vikingo, y liderá a tu clan desde las heladas costas de Noruega hasta las tierras de Inglaterra. Construí tu asentamiento, forjá alianzas y escribí tu saga en la historia de los invasores nórdicos.",
        "genre": "Acción / Aventura / RPG / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 10600,
                "priceSecondary": 6100,
                "image": "assasimvalha.jpg",
                "id": "31__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/1908/cL56NlIExh6iTw6gbcIvmUQ0.png",
                "id": "31__deluxe"
            },
            {
                "key": "ragnarok",
                "name": "Ragnarök Edition",
                "pricePrimary": 24700,
                "priceSecondary": 17800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2206/TEWtiC5LVtpSL7fEGQhGCOEu.png",
                "id": "31__ragnarok"
            },
            {
                "id": "31__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 7600,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/0415/ftIpLCoyHCsWzH3EjYH6B9Mh.png"
            }
        ]
    },
    {
        "id": 32,
        "title": "The Witcher 3: Wild Hunt Remastered",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 20670,
        "priceSecondary": 14900,
        "pricePrimaryPS4": 20670,
        "priceSecondaryPS4": 14900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "thewitcher3remas.png",
        "description": "La obra maestra del RPG de mundo abierto, ahora completamente remasterizada. Viví la épica aventura de Geralt de Rivia con gráficos renovados, ray tracing, todos los DLCs incluidos y cientos de horas de contenido en un mundo vivo, brutal y extraordinario.",
        "genre": "RPG / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 70 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 33,
        "title": "Battlefield 1",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7000,
        "priceSecondary": 4100,
        "pricePrimaryPS4": 7000,
        "priceSecondaryPS4": 4100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "bttle1.webp",
        "description": "Viajá a la Primera Guerra Mundial en el shooter más épico y visceral jamás creado. Combatí en los campos de batalla más devastadores de la historia con tanques, caballería, biplanos y armas de la época en mapas de escala monumental.",
        "genre": "Acción / Disparos / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 34,
        "title": "Call of Duty: WWII",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 8900,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 8900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "codww2.jpg",
        "description": "Call of Duty regresa a sus raíces con la Segunda Guerra Mundial. Desembarcá en Normandía, cruzá Europa y viví la campaña más emotiva de la saga. Multijugador clásico sin saltos ni jetpacks y modo Zombis Nazi incluido.",
        "genre": "Acción / Disparos / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 90 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 35,
        "title": "Call of Duty: Black Ops 3 con Zombis",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 36676,
        "priceSecondaryPS4": 26400,
        "isOffer": true,
        "oldPricePrimary": 30000,
        "discount": null,
        "image": "codblack3.jpg",
        "description": "El Black Ops más completo de la historia. Campaña futurista con habilidades cibernéticas, el multijugador más adictivo de la saga y el legendario modo Zombis con mapas clásicos y nuevas historias. Horas y horas de contenido garantizadas.",
        "genre": "Acción / Disparos / Zombis / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 100 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Zombies Chronicles Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "codblack3.jpg",
                "id": "35__standard"
            },
            {
                "id": "35__deluxe",
                "key": "deluxe",
                "name": "Zombies Chronicles Deluxe",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "codblack3.jpg"
            }
        ]
    },
    {
        "id": 42,
        "title": "Street Fighter 6",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "lucha",
        "pricePrimary": 20000,
        "priceSecondary": 14400,
        "pricePrimaryPS4": 16000,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "streetfig6.webp",
        "description": "La nueva evolución de la mítica saga de peleas de Capcom. Viví tres modos revolucionarios: Fighting Ground, World Tour y Battle Hub, con controles modernos o clásicos y combates de máximo nivel.",
        "genre": "Lucha / Acción / Competitivo online",
        "languages": "Español, Inglés, Japonés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "streetfig6.webp",
                "id": "42__standard"
            },
            {
                "key": "fighters_1_2",
                "name": "Years 1-2 Fighters Edition",
                "pricePrimary": 39000,
                "priceSecondary": 22600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/2004/19a29163af7681e5a48728d018de9539d00eb08a6738adec.png",
                "id": "42__fighters_1_2"
            }
        ]
    },
    {
        "id": 45,
        "title": "ARC Raiders",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 20670,
        "priceSecondary": 14900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "arc-raiders.jpg",
        "description": "De los creadores de The Finals (Embark Studios). Un intenso shooter de extracción y supervivencia en tercera persona ambientado en una Tierra futurista y letal. Uní fuerzas con otros Raiders o enfrentalos para saquear recursos vitales y sobrevivir a las implacables máquinas ARC.",
        "genre": "Acción / Disparos / Extracción / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 46,
        "title": "Borderlands 4",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 24300,
        "priceSecondary": 14100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/7c5546b3439d6f2a871b6d1e957b1718fe629bb5b064b8da.png",
        "description": "La legendaria saga de looter-shooters regresa con una entrega colosal en PlayStation 5. Explorá un nuevo planeta desconocido, dominá miles de millones de armas extravagantes y jugá en solitario o en cooperativo para derrotar a las nuevas y peligrosas amenazas del universo.",
        "genre": "Acción / Disparos en primera persona / RPG / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 75 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 24300,
                "priceSecondary": 14100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/7c5546b3439d6f2a871b6d1e957b1718fe629bb5b064b8da.png",
                "id": "46__standard"
            },
            {
                "id": "46__super_deluxe",
                "key": "super_deluxe",
                "name": "Super Deluxe Edition",
                "pricePrimary": 43100,
                "priceSecondary": 25000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/f6d5bad2e5f3ac0e4955c13922699c918917d271fada7fbb.png"
            }
        ]
    },
    {
        "id": 47,
        "title": "Clair Obscur: Expedition 33",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 39220,
        "priceSecondary": 28200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "expedition-33.jpg",
        "description": "Un innovador RPG cinemático con gráficos fotorrealistas en Unreal Engine 5. Una vez al año, la Pintora se despierta y pinta un número maldito sobre su monolito, haciendo desaparecer a todos los de esa edad. Uníte a la Expedición 33 para destruirla antes de que pinte el próximo número.",
        "genre": "RPG por turnos reactivo / Aventura / Fantasía cinemática",
        "languages": "Español, Inglés, Francés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 48,
        "title": "LEGO® Batman™: El Legado del Caballero de la Noche",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 42200,
        "priceSecondary": 24500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/1316/3302f35b66691aa405aee31624c0c95fe73081be8e0c75bb.png",
        "description": "Recorré las calles de Gotham City junto al Dúo Dinámico y la Liga de la Justicia. Resolvé acertijos, desbloqueá decenas de trajes y villanos clásicos de DC con el inigualable humor y diversión cooperativa de LEGO para toda la familia.",
        "genre": "Aventura / Acción / Familiar / Superhéroes",
        "languages": "Español, Inglés",
        "size": "Aprox. 25 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 42200,
                "priceSecondary": 24500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/1316/3302f35b66691aa405aee31624c0c95fe73081be8e0c75bb.png",
                "id": "48__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 53400,
                "priceSecondary": 31000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/1118/04a1dccd62834eabfac097824ab1c352ea2b39ca8a092228.png",
                "id": "48__deluxe"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 49,
        "title": "UNCHARTED: The Nathan Drake Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 7600,
        "priceSecondary": 5500,
        "pricePrimaryPS4": 7600,
        "priceSecondaryPS4": 5500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "uncharted-collection.jpg",
        "description": "Reviví la legendaria trilogía que redefinió los videojuegos de acción y aventuras: Drake's Fortune, Among Thieves y Drake's Deception, totalmente remasterizados a 1080p y 60 FPS con mejoras en iluminación, texturas y jugabilidad.",
        "genre": "Acción / Aventura / Disparos / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 50,
        "title": "Need for Speed™ Unbound",
        "platforms": [
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 8800,
        "priceSecondary": 5100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2212/wN4mS0adbyqFvKLTTgdBor67.png",
        "description": "Competí contra el reloj, burlá a la policía y participá en las eliminatorias semanales para llegar a The Grand, la carrera callejera definitiva de Lakeshore. Llená tu garaje de autos personalizados con un estilo visual graffiti revolucionario y banda sonora de primer nivel.",
        "genre": "Carreras / Conducción / Tuning / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 35 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8800,
                "priceSecondary": 5100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2212/wN4mS0adbyqFvKLTTgdBor67.png",
                "id": "50__standard"
            },
            {
                "id": "50__ultimate_collection",
                "key": "ultimate_collection",
                "name": "Ultimate Collection",
                "pricePrimary": 14500,
                "priceSecondary": 8400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202410/1419/14c01a05e7a3897365d77740cec4ed287e95b33a143ff89f.png"
            }
        ]
    },
    {
        "id": 51,
        "title": "Forza Horizon 5",
        "platforms": [
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 25100,
        "priceSecondary": 14600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
        "description": "Explorá los paisajes cambiantes y vibrantes de México en un mundo abierto sin límites con cientos de los mejores autos del mundo. La Edición Deluxe incluye el juego completo y el pase de autos con decenas de vehículos exclusivos adicionales.",
        "genre": "Carreras / Conducción / Mundo Abierto / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 110 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25100,
                "priceSecondary": 14600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
                "id": "51__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 39900,
                "priceSecondary": 23100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202502/0323/d808653f2c2453e79433628e31f673ef3976c6771d39228a.png",
                "id": "51__premium"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 52,
        "title": "Mafia: Trilogy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 12500,
        "priceSecondary": 8500,
        "pricePrimaryPS4": 12500,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mafia-trilogy.jpg",
        "description": "Viví la vida de un gángster en tres épocas del crimen organizado en Estados Unidos. Incluye Mafia: Edición Definitiva (remake total de Lost Heaven), Mafia II: Edición Definitiva (Empire Bay remasterizado) y Mafia III: Edición Definitiva (la venganza de Lincoln Clay en New Bordeaux).",
        "genre": "Acción / Aventura / Mundo Abierto / Crimen",
        "languages": "Español, Inglés",
        "size": "Aprox. 95 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 54,
        "title": "God of War: Edición Digital Deluxe",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "god-of-war-deluxe.jpg",
        "description": "Kratos ahora vive en las tierras nórdicas como hombre alejado de la sombra de los dioses. Junto a su hijo Atreus, deberá luchar para sobrevivir y cumplir una promesa personal. La Edición Digital Deluxe incluye armaduras exclusivas, set de escudos, cómic digital de Dark Horse y libro de arte.",
        "genre": "Acción / Aventura / Mitología / RPG",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 55,
        "title": "NARUTO SHIPPUDEN: Ultimate Ninja STORM Trilogy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 16112,
        "priceSecondary": 11600,
        "pricePrimaryPS4": 16112,
        "priceSecondaryPS4": 11600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "naruto-storm-trilogy.jpg",
        "description": "La colección definitiva que reúne los tres primeros juegos de la aclamada saga STORM en un solo paquete remasterizado: Ultimate Ninja STORM, STORM 2 y STORM 3 Full Burst. Reviví los momentos más épicos de Naruto y Naruto Shippuden con combates 3D frenéticos y cinemáticas espectaculares.",
        "genre": "Lucha / Acción / Anime / Combate 3D",
        "languages": "Español, Inglés, Japonés",
        "size": "Aprox. 35 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 56,
        "title": "MotoGP™ 25",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3077390/header.jpg",
        "description": "Sentí la adrenalina del Campeonato Oficial de MotoGP™ 2025. Corré con todos los pilotos y circuitos oficiales de las categorías MotoGP, Moto2, Moto3 y MotoE. Físicas hiperrealistas de motos, clima dinámico, desgaste de neumáticos y modo carrera profundo para convertirte en campeón mundial.",
        "genre": "Carreras / Simulador de Motos / Deportes / Competición",
        "languages": "Español, Inglés, Italiano",
        "size": "Aprox. 30 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 57,
        "title": "Little Nightmares II",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 13900,
        "priceSecondaryPS4": 8100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "little-nightmares-2.jpg",
        "description": "Regresá a un mundo de fascinante terror en Little Nightmares II, una aventura de suspenso en la que jugás como Mono, un niño atrapado en un mundo distorsionado por la transmisión de una torre distante. Guiado por Six, deberán resolver oscuros misterios y eludir a los siniestros habitantes del lugar.",
        "genre": "Terror / Suspenso / Puzles / Plataformas",
        "languages": "Español, Inglés",
        "size": "Aprox. 15 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 58,
        "title": "Call of Duty: Modern Warfare 4",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 48400,
        "priceSecondary": 28100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1419/39e532d5d5a31d9113c7fa8f3e4c332af9428613efe01037.png",
        "description": "El nuevo y definitivo capítulo de la saga bélica más aclamada. Uníte al Capitán Price y la Fuerza Operativa 141 en una campaña global de alto impacto, combate táctico hiperrealista en PlayStation 5, multijugador renovado y el arsenal más avanzado jamás visto.",
        "genre": "Acción / Disparos en primera persona / Multijugador / Guerra moderna",
        "languages": "Español, Inglés",
        "size": "Aprox. 120 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 48400,
                "priceSecondary": 28100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1419/39e532d5d5a31d9113c7fa8f3e4c332af9428613efe01037.png",
                "id": "58__standard"
            },
            {
                "id": "58__vault",
                "key": "vault",
                "name": "Vault Edition",
                "pricePrimary": 74200,
                "priceSecondary": 43000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/2020/60be9c36b8646660dc80e99e50483eecb3f99df636adece1.png"
            }
        ]
    },
    {
        "id": 59,
        "title": "DiRT Rally 2.0",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": 21000,
        "priceSecondaryPS4": 12200,
        "isOffer": true,
        "oldPricePrimary": 22000,
        "discount": "-25%",
        "image": "dirt-rally-2.jpg",
        "description": "Viví la experiencia definitiva de rally todoterreno a través de circuitos icónicos de Nueva Zelanda, Argentina, España, Polonia, Australia y EE.UU. con físicas hiperrealistas y degradación de pista.",
        "genre": "Carreras / Rally / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 60,
        "title": "Until Dawn",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 7500,
        "priceSecondary": 5900,
        "pricePrimaryPS4": 7500,
        "priceSecondaryPS4": 5900,
        "isOffer": true,
        "oldPricePrimary": 10500,
        "discount": "-28%",
        "image": "until-dawn-2015.jpg",
        "description": "Ocho amigos atrapados en un refugio de montaña aislado descubren que no están solos. Tus decisiones y el 'efecto mariposa' determinarán quién sobrevive hasta el amanecer.",
        "genre": "Terror / Supervivencia / Cinemático / Narrativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 46 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7500,
                "priceSecondary": 5900,
                "image": "until-dawn-2015.jpg",
                "id": "60__standard"
            },
            {
                "key": "ps5_remake",
                "name": "Edición PS5",
                "pricePrimary": 29000,
                "priceSecondary": 20900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202401/2910/d48262b72a5a2daa3ca3aed6c8f42c44f3fdaf2902265a13.png",
                "id": "60__ps5_remake"
            }
        ]
    },
    {
        "id": 62,
        "title": "Uncharted: Colección Legado de Ladrones",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 20000,
        "priceSecondary": 10000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "uncharted-legado-ladrones.jpg",
        "description": "Viví las aclamadas aventuras cinematográficas de UNCHARTED 4: A Thief's End y UNCHARTED: The Lost Legacy, remasterizadas con gráficos deslumbrantes en 4K y 60 FPS en PlayStation 5.",
        "genre": "Acción / Aventura / Disparos / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 68 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 63,
        "title": "Infamous Second Son",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7500,
        "priceSecondary": 6000,
        "pricePrimaryPS4": 7500,
        "priceSecondaryPS4": 6000,
        "isOffer": true,
        "oldPricePrimary": 11000,
        "discount": "-32%",
        "image": "infamous-second-son.jpg",
        "description": "Rodeado por una sociedad que les teme, los superhumanos son perseguidos. Delsin Rowe descubre sus asombrosos poderes de humo, neón y video en las calles de Seattle.",
        "genre": "Acción / Superpoderes / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 24 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 64,
        "title": "Detroit: Become Human",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7900,
        "isOffer": true,
        "oldPricePrimary": 11000,
        "discount": "-32%",
        "image": "detroit-become-human.jpg",
        "description": "Detroit, 2038. La tecnología ha evolucionado hasta crear androides idénticos a los humanos. Controlá tres androides distintos en una historia profunda donde cada decisión tiene consecuencias irreversibles.",
        "genre": "Aventura / Narrativo / Ciencia Ficción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 42 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 65,
        "title": "Horizon Forbidden West",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 21000,
        "priceSecondaryPS4": 12200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "horizon-forbidden-west.jpg",
        "description": "Acompañá a Aloy mientras desafía una frontera majestuosa pero peligrosa en el Oeste Prohibido, enfrentando máquinas asombrosas y nuevas tribus misteriosas para salvar el futuro de la Tierra.",
        "genre": "Acción / Aventura / Mundo Abierto / RPG",
        "languages": "Español, Inglés",
        "size": "Aprox. 90 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 66,
        "title": "Cyberpunk 2077",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": 21000,
        "priceSecondaryPS4": 12200,
        "isOffer": true,
        "oldPricePrimary": 25000,
        "discount": "-24%",
        "image": "cyberpunk-2077.jpg",
        "description": "Un RPG de acción en mundo abierto ambientado en Night City, una megalópolis obsesionada con el poder, el glamur y la modificación corporal. Jugá como V, un mercenario que busca un implante único que otorga la inmortalidad.",
        "genre": "RPG / Acción / Mundo Abierto / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4tKNFj9C00giTzYtH8PF1.png",
                "id": "66__standard"
            },
            {
                "key": "ultimate_ps5",
                "name": "Ultimate Edition (PS5)",
                "pricePrimary": 37206,
                "priceSecondary": 26800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202311/2812/d2a44736cace2e6cb1a8244455e8890b0afb17d663552e7d.png",
                "id": "66__ultimate_ps5"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 67,
        "title": "WWE 2K26",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 28000,
        "priceSecondary": 17000,
        "pricePrimaryPS4": 28000,
        "priceSecondaryPS4": 17000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "wwe-2k26.jpg",
        "description": "La máxima experiencia de lucha libre profesional. Modos Showcase legendarios, física de combate mejorada, modo Mi Leyenda y un roster colosal con las mayores superestrellas e íconos de la WWE.",
        "genre": "Deportes / Lucha Libre / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 80 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 68,
        "title": "No Man's Sky",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 24000,
        "priceSecondary": 15000,
        "pricePrimaryPS4": 24000,
        "priceSecondaryPS4": 15000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "no-mans-sky.jpg",
        "description": "Una aventura de ciencia ficción épica en un universo infinito generado por procedimientos. Explorá planetas inexplorados, comerciá, construí bases y sobreviví junto a tus amigos con juego cruzado.",
        "genre": "Aventura / Exploración / Supervivencia / Espacio",
        "languages": "Español, Inglés",
        "size": "Aprox. 18 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 69,
        "title": "Need for Speed Heat",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 7600,
        "priceSecondary": 5500,
        "pricePrimaryPS4": 7600,
        "priceSecondaryPS4": 5500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/3121/Xz6kd2CORZxe8JnfNJwvA35A.png",
        "description": "Quemá el asfalto de día en carreras autorizadas del Speedhunters Showdown y arriesgalo todo de noche en carreras callejeras clandestinas huyendo de una fuerza policial corrupta en Palm City.",
        "genre": "Carreras / Conducción / Tuning / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 30 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/3121/Xz6kd2CORZxe8JnfNJwvA35A.png",
                "id": "69__standard"
            },
            {
                "id": "69__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 8800,
                "priceSecondary": 5100,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307N1Juv68y8uNp4wQSfMgsCkchOdKIxajevhh8K8-4F00hO-gJw_fy9-SYdKSDO8zj1fvwnLYvrbKmMNS-wv0hLIyZM1P.png"
            }
        ]
    },
    {
        "id": 70,
        "title": "Resident Evil 6",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 7000,
        "priceSecondary": 4100,
        "pricePrimaryPS4": 7000,
        "priceSecondaryPS4": 4100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "re6.jpg",
        "description": "Combinando acción y survival horror, Leon S. Kennedy, Chris Redfield y Jake Muller enfrentan una amenaza bioterrorista global a escala sin precedentes con campañas entrelazadas en cooperativo.",
        "genre": "Acción / Terror / Disparos en tercera persona / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 20 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 71,
        "title": "Naruto Shippuden: Ultimate Ninja Storm 4",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 9300,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 9300,
        "priceSecondaryPS4": 6700,
        "isOffer": true,
        "oldPricePrimary": 22000,
        "discount": "-25%",
        "image": "naruto-storm-4.jpg",
        "description": "El clímax definitivo de la serie STORM. Viví la Gran Cuarta Guerra Ninja con batallas cinemáticas a escala colosal, el sistema de cambio de líder de equipo y combates 3D espectaculares.",
        "genre": "Lucha / Acción / Anime / Combate 3D",
        "languages": "Español, Inglés, Japonés",
        "size": "Aprox. 40 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 72,
        "title": "Star Wars Battlefront 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "sw-battlefront-2.jpg",
        "description": "Conviértete en el héroe supremo en batallas masivas a través de las tres eras de Star Wars. Piloteá cazas estelares, desatá el poder de los sables de luz y jugá una emocionante campaña canónica imperial.",
        "genre": "Acción / Disparos / Ciencia Ficción / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 55 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 73,
        "title": "LEGO DC Super-Villains",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 9646,
        "priceSecondary": 6900,
        "pricePrimaryPS4": 9646,
        "priceSecondaryPS4": 6900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "lego-dc-super-villains.jpg",
        "description": "Es bueno ser malo. Creá tu propio supervillano novato y desatá travesuras desopilantes junto al Guasón, Harley Quinn y la Liga de la Injusticia en una aventura LEGO llena de acción.",
        "genre": "Aventura / Familiar / Superhéroes / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 20 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 74,
        "title": "Jurassic World Evolution 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "estrategia",
        "pricePrimary": 16112,
        "priceSecondary": 11600,
        "pricePrimaryPS4": 16112,
        "priceSecondaryPS4": 11600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "jurassic-world-evolution-2.jpg",
        "description": "Construí y gestioná tu propio parque jurásico. Con más de 75 especies prehistóricas asombrosas, reptiles marinos y voladores, y un profundo modo Teoría del Caos con escenarios icónicos del cine.",
        "genre": "Estrategia / Gestión / Simulación / Dinosaurios",
        "languages": "Español, Inglés",
        "size": "Aprox. 15 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 75,
        "title": "Lote de Red Dead Redemption",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 40000,
        "priceSecondary": 28000,
        "pricePrimaryPS4": 40000,
        "priceSecondaryPS4": 28000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "lote-red-dead-redemption.jpg",
        "description": "La colección definitiva de Rockstar Games. Incluye las dos obras maestras del Lejano Oeste: Red Dead Redemption (con la expansión zombi Undead Nightmare) y Red Dead Redemption 2 con Red Dead Online.",
        "genre": "Acción / Aventura / Mundo Abierto / Western",
        "languages": "Español, Inglés",
        "size": "Aprox. 140 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 76,
        "title": "The Last of Us Parte 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 22200,
        "priceSecondary": 16000,
        "pricePrimaryPS4": 22200,
        "priceSecondaryPS4": 16000,
        "isOffer": true,
        "oldPricePrimary": 29500,
        "discount": "-25%",
        "image": "tlou-part2.jpg",
        "description": "Cinco años después de su peligroso viaje por los Estados Unidos pospandémicos, Ellie y Joel se han asentado en Jackson. Pero un evento devastador lleva a Ellie a una implacable búsqueda de justicia y venganza.",
        "genre": "Acción / Aventura / Supervivencia / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 80 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 77,
        "title": "Outlast Trinity",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "outlast-trinity.jpg",
        "description": "El paquete de terror definitivo que reúne más de 20 horas de puro pánico: Outlast 1, el perturbador DLC Whistleblower y la estremecedora secuela Outlast 2 en los cañones de Arizona.",
        "genre": "Terror / Survival Horror / Primera persona",
        "languages": "Español, Inglés",
        "size": "Aprox. 35 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 78,
        "title": "Back 4 Blood",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 6148,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "back-4-blood-ultimate.jpg",
        "description": "De los creadores de Left 4 Dead. Un electrizante shooter en primera persona cooperativo de 4 jugadores. La Edición Ultimate incluye el pase anual con nuevas campañas, personajes y apariencias exclusivas.",
        "genre": "Acción / Disparos / Zombis / Cooperativo online",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "back-4-blood-ultimate.jpg",
                "id": "78__standard"
            },
            {
                "id": "78__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 6100,
                "priceSecondary": 3500,
                "image": "back-4-blood-ultimate.jpg"
            }
        ]
    },
    {
        "id": 79,
        "title": "Days Gone",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "accion",
        "pricePrimary": 20000,
        "priceSecondary": 10000,
        "pricePrimaryPS4": 27000,
        "priceSecondaryPS4": 10000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1259420/header.jpg",
        "description": "Manejá y luchá a través de los letales bosques del Pacífico Noroeste como Deacon St. John, un cazarrecompensas que enfrenta hordas implacables de engendros en su moto personalizada.",
        "genre": "Acción / Aventura / Mundo Abierto / Survival Horror",
        "languages": "Español, Inglés",
        "size": "Aprox. 67 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 80,
        "title": "Bloodborne",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "bloodborne.jpg",
        "description": "De FromSoftware y Hidetaka Miyazaki. Adentrate en la ciudad gótica y maldita de Yharnam, asolada por una enfermedad que transforma a las personas en bestias voraces. Combates implacables y atmósfera inigualable.",
        "genre": "Action RPG / Souls-like / Fantasía oscura / Terror gótico",
        "languages": "Español, Inglés",
        "size": "Aprox. 30 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7500,
                "image": "bloodborne.jpg",
                "id": "80__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition Bundle",
                "pricePrimary": 17900,
                "priceSecondary": 12900,
                "image": "https://image.api.playstation.com/cdn/UP9000/CUSA00900_00/9EJsLXyKS0S1BRey5nwQBOuYr6EDRbGX.png",
                "id": "80__complete"
            }
        ]
    },
    {
        "id": 81,
        "title": "Mortal Kombat 11 Ultimate",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "lucha",
        "pricePrimary": 8500,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 8500,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mk11-ultimate.jpg",
        "description": "La experiencia definitiva de MK11. Incluye las dos aclamadas campañas de historia (incluyendo Aftermath) y los 37 personajes jugables con Rambo, Terminator, Robocop, Spawn, Mileena y Rain.",
        "genre": "Lucha / Acción / Competitivo",
        "languages": "Español, Inglés",
        "size": "Aprox. 65 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 82,
        "title": "Lote Mortal Kombat 11 Ultimate + Injustice 2 Legendary Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mk11-injustice2-bundle.jpg",
        "description": "El megapaquete de lucha definitivo de NetherRealm Studios. Dos colosos completos: Mortal Kombat 11 Ultimate al 100% junto a Injustice 2 Legendary Edition con todos sus héroes y villanos de DC.",
        "genre": "Lucha / Acción / Superhéroes / Pack Doble",
        "languages": "Español, Inglés",
        "size": "Aprox. 110 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 84,
        "title": "Resident Evil Remake Trilogy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 29900,
        "priceSecondary": 17300,
        "pricePrimaryPS4": 29900,
        "priceSecondaryPS4": 17300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "re-remake-trilogy.jpg",
        "description": "Reviví tres de los mejores survival horror de todos los tiempos totalmente reconstruidos en el motor RE Engine: Resident Evil 2, Resident Evil 3 y el galardonado Resident Evil 4 Remake.",
        "genre": "Terror / Survival Horror / Acción / Trilogía",
        "languages": "Español, Inglés",
        "size": "Aprox. 95 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 85,
        "title": "Dead by Daylight",
        "platforms": [
            "PS5",
            "PS4"
        ],
        "category": "terror",
        "pricePrimary": 16000,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 16000,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "dead-by-daylight.jpg",
        "description": "El juego de terror asimétrico multijugador por excelencia (4 contra 1). Un asesino despiadado acecha a cuatro supervivientes que intentan desesperadamente escapar para evitar una muerte sangrienta.",
        "genre": "Terror / Asimétrico / Multijugador online / Supervivencia",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16000,
                "priceSecondary": 9500,
                "image": "dead-by-daylight.jpg",
                "id": "85__standard"
            },
            {
                "id": "85__jason",
                "key": "jason",
                "name": "Jason Edition",
                "pricePrimary": 17200,
                "priceSecondary": 10000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/0822/88433457256d7973d3bc95c82d339a2567031c63a8119a7e.png"
            },
            {
                "id": "85__anniversary_10",
                "key": "anniversary_10",
                "name": "10th Anniversary Edition",
                "pricePrimary": 25900,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202611/2418/858895e6d994bd1ea0b70e4782258ea548eb9b8710b25e73.png"
            }
        ]
    },
    {
        "id": 86,
        "title": "Silent Hill 2",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 20700,
        "priceSecondary": 12000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/2000/IgwsFz9BiBrFvyV7pIWpoVgd.png",
        "description": "Experimentá una obra maestra del terror psicológico totalmente reconstruida para PlayStation 5. Tras recibir una carta de su difunta esposa, James se dirige al misterioso pueblo de Silent Hill, donde la culpa y las pesadillas cobran vida en Unreal Engine 5 con audio 3D inmersivo.",
        "genre": "Terror psicológico / Survival Horror",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 20700,
                "priceSecondary": 12000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/2000/IgwsFz9BiBrFvyV7pIWpoVgd.png",
                "id": "86__standard"
            },
            {
                "id": "86__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202404/2513/cbb048cb3953c4316cb64d7cd30310707206f4f46e94a8d6.png"
            }
        ]
    },
    {
        "id": 92,
        "title": "Mortal Kombat 1 Definitive Edition",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 18500,
        "priceSecondary": 10000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "mk1-definitive.jpg",
        "description": "Un nuevo universo creado por el Dios del Fuego Liu Kang. Descubrí el renovado sistema de combate con luchadores Kameo, modo Invasiones y gráficos de última generación exclusivos para PlayStation 5.",
        "genre": "Lucha / Acción / Gore / Competitivo",
        "languages": "Español, Inglés",
        "size": "Aprox. 100 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 93,
        "title": "Fórmula 1 25 + Pack 2026",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "formula-1-pack-2026.jpg",
        "description": "La experiencia oficial de Fórmula 1 25 con el pack especial de contenidos exclusivos de la temporada 2026. Sentí la máxima velocidad con físicas hiperrealistas EA SPORTS Dynamic Handling y modo Carrera Profesional renovado.",
        "genre": "Carreras / Conducción / Simulación / Formula 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 99,
        "title": "Atomic Heart",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 19398,
        "priceSecondary": 14000,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/668580/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Atomic Heart - Gold Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 19398,
                "priceSecondary": 14000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202209/2815/SSru3b0CYWviMXfW6bYgaWlX.png",
                "id": "99__standard"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 34874,
                "priceSecondary": 25100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202604/0713/3c4732ba6bad2bc03e092fa09fa450ae405039fe8bf88ab5.png",
                "id": "99__ultimate"
            },
            {
                "id": "99__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/668580/header.jpg"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 104,
        "title": "Blasphemous + Blasphemous 2 Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11020,
        "priceSecondary": 6600,
        "pricePrimaryPS4": 11020,
        "priceSecondaryPS4": 6600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202310/0410/40296da4ea5d7340884d420841f3715c66f61cebe0b77947.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Blasphemous + Blasphemous 2 Bundle. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 106,
        "title": "BLEACH Rebirth of Souls",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 29890,
        "priceSecondary": 17900,
        "pricePrimaryPS4": 29890,
        "priceSecondaryPS4": 17900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1689620/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en BLEACH Rebirth of Souls. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 108,
        "title": "Borderlands 3",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 4500,
        "priceSecondary": 2600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Borderlands 3: Ultimate Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 4500,
                "priceSecondary": 2600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
                "id": "108__standard"
            },
            {
                "key": "super_deluxe",
                "name": "Super Deluxe Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2322/4hbCDBET2tJsBEszKxO8o33c.png",
                "id": "108__super_deluxe"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 109,
        "title": "Borderlands Legendary Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11870,
        "priceSecondary": 7100,
        "pricePrimaryPS4": 11870,
        "priceSecondaryPS4": 7100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307_kAlBbq5qZ1xM8kYXACaoHOktbd0SJqFG9e3eetL-4sOU2n1Taw_MIQMsV2qEGK3yOXyqANMp4MCHH0_pJJjo85ExFP.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Borderlands Legendary Collection. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 111,
        "title": "Cronos: The New Dawn",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29000,
        "priceSecondary": 20900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2101960/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Cronos: The New Dawn. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 116,
        "title": "Dead Space Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 8800,
        "priceSecondary": 5100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Dead Space Digital Deluxe Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 117,
        "title": "DEATH STRANDING Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 22600,
        "priceSecondary": 16300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/2715/ccTNECyr1IGEMh28b63gZzOv.png",
        "description": "Embarcate en un viaje inolvidable con DEATH STRANDING DIRECTOR’S CUT Digital Deluxe Edition. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 118,
        "title": "Demon's Souls Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 44800,
        "priceSecondary": 26000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202011/1717/GemRaOZaCMhGxQ9dRhnQQyT5.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Demon's Souls Digital Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 124,
        "title": "Jurassic World Evolution 3",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 44096,
        "priceSecondary": 31700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2958130/df39f8c59232633e8e01ab63313b095402bdd0d5/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Jurassic World Evolution 3. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 127,
        "title": "LEGO® Batman™ 3: Más allá de Gotham Edición Deluxe",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 49000,
        "priceSecondary": 30000,
        "pricePrimaryPS4": 49000,
        "priceSecondaryPS4": 30000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/313690/header.jpg",
        "description": "Diversión asegurada para toda la familia en LEGO® Batman™ 3: Más allá de Gotham Edición Deluxe. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 128,
        "title": "LEGO® Marvel Super Heroes 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 7310,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7310,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/647830/header.jpg",
        "description": "Diversión asegurada para toda la familia en LEGO® Marvel Super Heroes 2. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 129,
        "title": "LEGO® Marvel™ Super Heroes",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 7310,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7310,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/249130/header.jpg",
        "description": "Diversión asegurada para toda la familia en LEGO® Marvel™ Super Heroes. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 130,
        "title": "Lies of P: Overture Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/2608/ebb28e14f8f0278f4237c7296eb8d80753fa110f7a65e47b.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Lies of P: Overture Bundle. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 131,
        "title": "Little Nightmares Enhanced Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 6700,
        "priceSecondary": 4800,
        "pricePrimaryPS4": 6700,
        "priceSecondaryPS4": 4800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/424840/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Little Nightmares Enhanced Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 132,
        "title": "Little Nightmares III",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": 21000,
        "priceSecondaryPS4": 12200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1392860/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Little Nightmares III. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 133,
        "title": "Marvel vs. Capcom: Infinite - Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 11870,
        "priceSecondary": 7100,
        "pricePrimaryPS4": 11870,
        "priceSecondaryPS4": 7100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/493840/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en Marvel vs. Capcom: Infinite - Deluxe Edition. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 135,
        "title": "Metro Exodus: Gold Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 6200,
        "priceSecondary": 3600,
        "pricePrimaryPS4": 6200,
        "priceSecondaryPS4": 3600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/412020/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Metro Exodus: Gold Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 136,
        "title": "Middle-earth™: Shadow of Mordor™-Game of the Year Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7310,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7310,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/241930/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Middle-earth™: Shadow of Mordor™-Game of the Year Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 137,
        "title": "Middle-earth™: Shadow of War™ Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7314,
        "priceSecondary": 5300,
        "pricePrimaryPS4": 7314,
        "priceSecondaryPS4": 5300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Middle-earth™: Shadow of War™ Definitive Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 138,
        "title": "Monster Hunter Wilds",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Monster Hunter Wilds. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
                "id": "138__standard"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 58800,
                "priceSecondary": 34100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202607/1001/aa8f10d14de307b2ae92afdabb0a94efa1b08bf9ceadc052.png",
                "id": "138__gold"
            }
        ]
    },
    {
        "id": 139,
        "title": "Monster Hunter World: Iceborne Master Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307OzACFkERRwQN_F4rHMr368XWJfTAt3nnF0ytjpWyat0HCsrwZhS9VlDvAYSKfYEPxF3jPpR1w647n8lb-Zgou0SjGKW.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Monster Hunter World: Iceborne Master Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 143,
        "title": "Persona 5 Royal",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 18300,
        "priceSecondary": 13200,
        "pricePrimaryPS4": 18300,
        "priceSecondaryPS4": 13200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202209/0202/OjPcc6QP2W8kImOhWSnzojn3.png",
        "description": "Sumergite en una historia épica con Persona®5 Royal Ultimate Edition. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 144,
        "title": "Plants vs. Zombies: Battle for Neighborville™",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 10600,
        "priceSecondaryPS4": 6100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1262240/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Plants vs. Zombies: Battle for Neighborville™. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 146,
        "title": "REANIMAL",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29890,
        "priceSecondary": 17900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2129530/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con REANIMAL. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 147,
        "title": "Resonance: A Plague Tale Legacy",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 44800,
        "priceSecondary": 26000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2713000/fd497979801c646561040243e1aa64a73d11f13a/header.jpg",
        "description": "Embarcate en un viaje inolvidable con Resonance: A Plague Tale Legacy. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 148,
        "title": "Rise of the Tomb Raider: 20º aniversario",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 5300,
        "priceSecondary": 3100,
        "pricePrimaryPS4": 5300,
        "priceSecondaryPS4": 3100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/391220/header.jpg",
        "description": "Embarcate en un viaje inolvidable con Rise of the Tomb Raider: 20º aniversario. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 149,
        "title": "RoboCop: Rogue City",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png",
        "description": "Disfrutá de la máxima acción y adrenalina con RoboCop: Rogue City - Alex Murphy Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png",
                "id": "149__standard"
            },
            {
                "id": "149__collection",
                "key": "collection",
                "name": "Collection",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2014/464a4d7b4ec33c958e8c6649331687c94b21c1315544a60f.png"
            }
        ]
    },
    {
        "id": 151,
        "title": "Shadow of the Tomb Raider Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 6200,
        "priceSecondary": 3600,
        "pricePrimaryPS4": 6200,
        "priceSecondaryPS4": 3600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/750920/header.jpg",
        "description": "Embarcate en un viaje inolvidable con Shadow of the Tomb Raider Definitive Edition. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 155,
        "title": "The Evil Within",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 6700,
        "priceSecondary": 4800,
        "pricePrimaryPS4": 6700,
        "priceSecondaryPS4": 4800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/268050/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en The Evil Within. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 156,
        "title": "Ultimate Marvel vs. Capcom 3",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 7310,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7310,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/357190/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en Ultimate Marvel vs. Capcom 3. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 159,
        "title": "World War Z: Aftermath Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 19400,
        "priceSecondary": 11600,
        "pricePrimaryPS4": 19400,
        "priceSecondaryPS4": 11600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/b35277055fbb7e07c26c5e31e4398684c6461d53/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con World War Z: Aftermath Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 163,
        "title": "Avatar: Frontiers of Pandora™",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/0113/38ad0cc5b92af440d46ccebf5d1f271213d656684fce3385.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Avatar: Frontiers of Pandora™ Edición Desde las Cenizas. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/0113/38ad0cc5b92af440d46ccebf5d1f271213d656684fce3385.png",
                "id": "163__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3009/e551516408647e86f667c4326b12d31b3f4c6cd8419ba86a.png",
                "id": "163__complete"
            },
            {
                "key": "from_the_ashes",
                "name": "From The Ashes Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3008/91303772a4abc7862d8f2829abc6c2293dd7f63ce3319813.png",
                "id": "163__from_the_ashes"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 164,
        "title": "BEYOND: Two Souls™",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 15370,
        "priceSecondary": 9200,
        "pricePrimaryPS4": 15370,
        "priceSecondaryPS4": 9200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/960990/header.jpg",
        "description": "Embarcate en un viaje inolvidable con BEYOND: Two Souls™. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 172,
        "title": "DRAGON QUEST XI S: Ecos de un pasado perdido - Edición definitiva",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 20000,
        "priceSecondary": 14400,
        "pricePrimaryPS4": 20000,
        "priceSecondaryPS4": 14400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295510/header.jpg",
        "description": "Sumergite en una historia épica con DRAGON QUEST XI S: Ecos de un pasado perdido - Edición definitiva. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 178,
        "title": "Heavy Rain",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 17070,
        "priceSecondary": 10200,
        "pricePrimaryPS4": 17070,
        "priceSecondaryPS4": 10200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/960910/header.jpg",
        "description": "Embarcate en un viaje inolvidable con Heavy Rain. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 179,
        "title": "Hi-Fi RUSH Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 19820,
        "priceSecondary": 11900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817230/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Hi-Fi RUSH Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 182,
        "title": "Indiana Jones and the Great Circle Premium Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 42200,
        "priceSecondary": 24500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2677660/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Indiana Jones and the Great Circle Premium Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 186,
        "title": "JoJo's Bizarre Adventure: All-Star Battle R Ultimate Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 29890,
        "priceSecondary": 17900,
        "pricePrimaryPS4": 29890,
        "priceSecondaryPS4": 17900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1372110/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en JoJo's Bizarre Adventure: All-Star Battle R Ultimate Edition. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 188,
        "title": "Just Cause 4 - Gold Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 10100,
        "priceSecondary": 7300,
        "pricePrimaryPS4": 10100,
        "priceSecondaryPS4": 7300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307qGmqy1ZvihqcOEioHrr9SL8Ds4sXtIS65WTgyCnjI748HEhb4m6V2CfthjRPGxgbS4pd7f0qSX7dx_NfckIq0kytz4t.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Just Cause 4 - Gold Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 190,
        "title": "Kingdom Come: Deliverance II Royal Edition",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 27700,
        "priceSecondary": 16100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
        "description": "Sumergite en una historia épica con Kingdom Come: Deliverance II Royal Edition. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "190__royal",
                "key": "royal",
                "name": "Royal Edition",
                "pricePrimary": 27700,
                "priceSecondary": 16100,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg"
            },
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1208/05a84ce968125d79fa36484c5a756a1c8d9b05622aae21c1.png",
                "id": "190__standard"
            },
            {
                "key": "saga_bundle",
                "name": "Saga Bundle",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2312/df6288df60198041f45b00b1900a2e892f84a0d0b526634b.png",
                "id": "190__saga_bundle"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 191,
        "title": "Kingdom Come: Deliverance Royal Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379430/header.jpg",
        "description": "Sumergite en una historia épica con Kingdom Come: Deliverance Royal Edition. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 197,
        "title": "Maneater",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8160,
        "priceSecondary": 4900,
        "pricePrimaryPS4": 8160,
        "priceSecondaryPS4": 4900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/629820/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Maneater. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 198,
        "title": "MARVEL vs. CAPCOM Fighting Collection: Arcade Classics",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 18020,
        "priceSecondary": 10800,
        "pricePrimaryPS4": 18020,
        "priceSecondaryPS4": 10800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2634890/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en MARVEL vs. CAPCOM Fighting Collection: Arcade Classics. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 202,
        "title": "Monster Hunter Rise + Sunbreak",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1702/6k8UAbDhMZOU9GdlsCB4lvdp.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Monster Hunter Rise + Sunbreak. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "rise_deluxe",
                "name": "Rise Deluxe Edition",
                "pricePrimary": 11872,
                "priceSecondary": 8500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1702/6k8UAbDhMZOU9GdlsCB4lvdp.png",
                "id": "202__rise_deluxe"
            },
            {
                "key": "sunbreak_deluxe",
                "name": "Rise + Sunbreak Deluxe",
                "pricePrimary": 19398,
                "priceSecondary": 14000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/1304/2ac7dcc9ebe4e71cb5e7450b336e5a663a0937a63a0c20f4.png",
                "id": "202__sunbreak_deluxe"
            },
            {
                "key": "rise",
                "name": "Monster Hunter Rise",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1504/KzeHCTuoWLV4Cl7wkDA2YwCo.png",
                "id": "202__rise"
            },
            {
                "key": "rise_sunbreak",
                "name": "Rise + Sunbreak",
                "pricePrimary": 11200,
                "priceSecondary": 6500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/1304/60641aa29bb861e3e5df9819ccf03bac7acc996c1c99e4b5.png",
                "id": "202__rise_sunbreak"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 208,
        "title": "MY HERO ACADEMIA: All’s Justice - Edición Ultimate",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 57770,
        "priceSecondary": 34700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2362050/e63898c933214573be0648eb652d327f893a0bdb/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en MY HERO ACADEMIA: All’s Justice - Edición Ultimate. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 216,
        "title": "Ratchet & Clank: Rift Apart",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11450,
        "priceSecondary": 6900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1895880/header.jpg",
        "description": "Embarcate en un viaje inolvidable con Ratchet & Clank: Rift Apart. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11450,
                "priceSecondary": 6900,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1895880/header.jpg",
                "id": "216__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 13900,
                "priceSecondary": 10000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202101/2819/iS8dmkMwS8lAJVBK7Y5BQh8u.png",
                "id": "216__digital_deluxe"
            }
        ]
    },
    {
        "id": 217,
        "title": "RIDE 5",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": 18020,
        "priceSecondaryPS4": 10800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
        "description": "Acelerá a fondo y dominá cada curva en RIDE 5 - Special Edition. Físicas realistas, gráficos deslumbrantes y la emoción de la velocidad pura.",
        "genre": "Carreras / Simulación / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
                "id": "217__standard"
            },
            {
                "key": "special",
                "name": "Special Edition",
                "pricePrimary": 16600,
                "priceSecondary": 12000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/0314/624219ff3358a1239b37e111a8b16b12c933a07a9356f33d.png",
                "id": "217__special"
            }
        ]
    },
    {
        "id": 221,
        "title": "Rust Console Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 39220,
        "priceSecondary": 23500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Rust Console Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 236,
        "title": "Undisputed - Championship Edition",
        "platforms": [
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 23900,
        "priceSecondary": 17200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/0309/e402de2c1beefa09c38e5b070ccaec0b5f0772cba3bbd3e6.png",
        "description": "Demostrá tus habilidades y conquistá la gloria en Undisputed - Championship Edition. Licencias oficiales, mecánicas avanzadas y máxima competitividad.",
        "genre": "Deportes / Competición / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 241,
        "title": "A Plague Tale: Innocence",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/752590/header.jpg",
        "description": "Embarcate en un viaje inolvidable con A Plague Tale: Innocence. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 242,
        "title": "A Plague Tale: Requiem",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 19200,
        "priceSecondary": 11100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1182900/header.jpg",
        "description": "Embarcate en un viaje inolvidable con A Plague Tale: Requiem. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 244,
        "title": "Days Gone Remastered",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "days-gone.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Days Gone Remastered. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 246,
        "title": "Devil May Cry 5",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11870,
        "priceSecondary": 7100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Devil May Cry 5 Special Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11870,
                "priceSecondary": 7100,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
                "id": "246__standard"
            },
            {
                "key": "vergil",
                "name": "DMC 5 + Vergil",
                "pricePrimary": 9300,
                "priceSecondary": 5400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3011/rYaiuh9eo4KaCjUjwQsA2xMP.png",
                "id": "246__vergil"
            },
            {
                "key": "deluxe_vergil",
                "name": "Deluxe + Vergil",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3012/TDnes9TlSnHVFG2ueothnDne.png",
                "id": "246__deluxe_vergil"
            },
            {
                "key": "special_ps5",
                "name": "Special Edition (PS5)",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202009/1710/UUnpHLJqLAIJX5HioswiPuAm.png",
                "id": "246__special_ps5"
            }
        ]
    },
    {
        "id": 248,
        "title": "Diablo® II + III (Diablo® Prime Evil Collection)",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 7310,
        "priceSecondary": 4400,
        "pricePrimaryPS4": 7310,
        "priceSecondaryPS4": 4400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/0204/bqsJIzUgiInrvLdjTyTMbE3K.png",
        "description": "Sumergite en una historia épica con Diablo® II + III (Diablo® Prime Evil Collection). Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 251,
        "title": "Dishonored®: Death of the Outsider™ - Lote Deluxe",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 14310,
        "priceSecondary": 8600,
        "pricePrimaryPS4": 14310,
        "priceSecondaryPS4": 8600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/614570/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Dishonored®: Death of the Outsider™ - Lote Deluxe. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 255,
        "title": "Dying Light 2 Stay Human: Digital Extras Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/534380/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Dying Light 2 Stay Human: Digital Extras Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 256,
        "title": "Dying Light: The Beast",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
        "description": "Viví una experiencia aterradora y llena de suspenso en Dying Light: The Beast Deluxe Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
                "id": "256__standard"
            },
            {
                "id": "256__definitive",
                "key": "definitive",
                "name": "Definitive Edition",
                "pricePrimary": 44800,
                "priceSecondary": 26000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/756ea11bae4aa2e1af95b779079a58e1d56b6d3fd106789d.png"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 261,
        "title": "Mortal Kombat: Legacy Kollection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 20000,
        "priceSecondary": 14400,
        "pricePrimaryPS4": 20000,
        "priceSecondaryPS4": 14400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3454980/24fece3b770962ade1a94dfb3f134befe97469b9/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en Mortal Kombat: Legacy Kollection. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 262,
        "title": "Outlast 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 11000,
        "priceSecondary": 7500,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/414700/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Outlast 2. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 269,
        "title": "RESIDENT EVIL 7 biohazard",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/418370/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en RESIDENT EVIL 7 biohazard. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 270,
        "title": "Resident Evil 7 Gold Edition & Village Gold Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 20800,
        "priceSecondary": 12100,
        "pricePrimaryPS4": 20800,
        "priceSecondaryPS4": 12100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202301/2006/4awSHeidkc4MhWt7J98SIcRj.png",
        "description": "Viví una experiencia aterradora y llena de suspenso en Resident Evil 7 Gold Edition & Village Gold Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 272,
        "title": "Resident Evil Requiem",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 39800,
        "priceSecondary": 23100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/ce5437442768e38eb575f205ab9397d0264017b0/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Resident Evil Requiem. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 275,
        "title": "Resident Evil Village",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en Resident Evil Village. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 276,
        "title": "SILENT HILL f - Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 31000,
        "priceSecondary": 20000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2947440/7e5d923ac622bd1775ebc9b5d4b5b0a24bf5ed40/header.jpg",
        "description": "Viví una experiencia aterradora y llena de suspenso en SILENT HILL f - Deluxe Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 278,
        "title": "Tomb Raider: Definitive Survivor Trilogy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 4200,
        "priceSecondary": 3000,
        "pricePrimaryPS4": 4200,
        "priceSecondaryPS4": 3000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202103/0411/6WCniRsHGdHc6mJU7rOQ6yRu.png",
        "description": "Embarcate en un viaje inolvidable con Tomb Raider: Definitive Survivor Trilogy. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 279,
        "title": "Assassin's Creed Mythology Pack",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 31200,
        "priceSecondary": 22500,
        "pricePrimaryPS4": 31200,
        "priceSecondaryPS4": 22500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202011/1020/rAbRudGTOKbY15mVDdlxtfMw.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Assassin's Creed Mythology Pack. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 282,
        "title": "Assetto Corsa",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/244210/header.jpg",
        "description": "Acelerá a fondo y dominá cada curva en Assetto Corsa. Físicas realistas, gráficos deslumbrantes y la emoción de la velocidad pura.",
        "genre": "Carreras / Simulación / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 283,
        "title": "Battlefield 4™ Premium Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7000,
        "priceSecondary": 4100,
        "pricePrimaryPS4": 7000,
        "priceSecondaryPS4": 4100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238860/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Battlefield 4™ Premium Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 284,
        "title": "Battlefield V Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1238810/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Battlefield V Definitive Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 287,
        "title": "Captain Tsubasa: Rise of New Champions Ultimate Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1163550/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Captain Tsubasa: Rise of New Champions Ultimate Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 288,
        "title": "Crash Bandicoot™ - Crashiversary Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 15580,
        "priceSecondary": 9300,
        "pricePrimaryPS4": 15580,
        "priceSecondaryPS4": 9300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202111/1823/eJC5Gvrsie9cGJsmHQHMZrWp.png",
        "description": "Diversión asegurada para toda la familia en Crash Bandicoot™ - Crashiversary Bundle. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 292,
        "title": "FAR CRY ANTHOLOGY BUNDLE",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 35900,
        "priceSecondary": 25800,
        "pricePrimaryPS4": 35900,
        "priceSecondaryPS4": 25800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202110/1419/sj7H2Xu61ieZeQB8oYlkzW7v.png",
        "description": "Disfrutá de la máxima acción y adrenalina con FAR CRY ANTHOLOGY BUNDLE. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 293,
        "title": "FINAL FANTASY VII REBIRTH",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 8900,
        "priceSecondary": 6400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2909400/64a1006a85342c7d3e4b1e1b8e562fee2dc86578/header.jpg",
        "description": "Sumergite en una historia épica con FINAL FANTASY VII REBIRTH. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8900,
                "priceSecondary": 6400,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2909400/64a1006a85342c7d3e4b1e1b8e562fee2dc86578/header.jpg",
                "id": "293__standard"
            },
            {
                "id": "293__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 12500,
                "priceSecondary": 7200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/3008/14981b706fb092042e01696cdce2af4d9c4ded0dd345578c.png"
            }
        ]
    },
    {
        "id": 294,
        "title": "FINAL FANTASY XV ROYAL EDITION",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 11900,
        "priceSecondary": 8600,
        "pricePrimaryPS4": 11900,
        "priceSecondaryPS4": 8600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0082/CUSA01633_00/kzdAiZGWkY7vPpmkRetq7MhOOvtrkGgW.png",
        "description": "Sumergite en una historia épica con FINAL FANTASY XV ROYAL EDITION. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 295,
        "title": "FINAL FANTASY XVI COMPLETE EDITION",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2515020/header.jpg",
        "description": "Sumergite en una historia épica con FINAL FANTASY XVI COMPLETE EDITION. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 296,
        "title": "inFAMOUS First Light",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8900,
        "priceSecondary": 6400,
        "pricePrimaryPS4": 8900,
        "priceSecondaryPS4": 6400,
        "isOffer": true,
        "oldPricePrimary": 11000,
        "discount": "-32%",
        "image": "https://image.api.playstation.com/cdn/UP9000/CUSA00575_00/ckxb96CizzzMlK4MQ9RCRSzinkHx3QfW.png",
        "description": "Disfrutá de la máxima acción y adrenalina con inFAMOUS First Light. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 300,
        "title": "LEGO Star Wars: The Skywalker Saga",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
        "description": "Diversión asegurada para toda la familia en LEGO® Star Wars™: The Skywalker Saga Deluxe Edition. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
                "id": "300__standard"
            },
            {
                "key": "galactic",
                "name": "Galactic Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/1320/nsr5lNmBzoKtqx8SkzagdRKF.png",
                "id": "300__galactic"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 305,
        "title": "Need for Speed™ Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 8900,
        "priceSecondary": 6400,
        "pricePrimaryPS4": 8900,
        "priceSecondaryPS4": 6400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1262540/header.jpg",
        "description": "Acelerá a fondo y dominá cada curva en Need for Speed™ Deluxe Edition. Físicas realistas, gráficos deslumbrantes y la emoción de la velocidad pura.",
        "genre": "Carreras / Simulación / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 306,
        "title": "Need for Speed™ Payback",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 7600,
        "priceSecondary": 5500,
        "pricePrimaryPS4": 7600,
        "priceSecondaryPS4": 5500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2510/VOSSvGjCpMF0uj9qQtmW6AnH.png",
        "description": "Acelerá a fondo y dominá cada curva en Need for Speed™ Payback. Físicas realistas, gráficos deslumbrantes y la emoción de la velocidad pura.",
        "genre": "Carreras / Simulación / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2510/VOSSvGjCpMF0uj9qQtmW6AnH.png",
                "id": "306__standard"
            },
            {
                "id": "306__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 9900,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/cdn/UP0006/CUSA05999_00/1kc41QDibiE675TsA4EDBnlgx8NcWgFL.png"
            }
        ]
    },
    {
        "id": 307,
        "title": "Need for Speed™ Rivals: Complete Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1262600/header.jpg",
        "description": "Acelerá a fondo y dominá cada curva en Need for Speed™ Rivals: Complete Edition. Físicas realistas, gráficos deslumbrantes y la emoción de la velocidad pura.",
        "genre": "Carreras / Simulación / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 309,
        "title": "NieR Replicant",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 7500,
        "priceSecondary": 5400,
        "pricePrimaryPS4": 7500,
        "priceSecondaryPS4": 5400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1113560/header.jpg",
        "description": "Sumergite en una historia épica con NieR Replicant. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 310,
        "title": "NieR: Automata™ Game of the YoRHa Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 17400,
        "priceSecondary": 10100,
        "pricePrimaryPS4": 17400,
        "priceSecondaryPS4": 10100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg",
        "description": "Sumergite en una historia épica con NieR: Automata™ Game of the YoRHa Edition. Personalizá a tu personaje, explorá mundos increíbles y tomá decisiones que forjarán tu destino.",
        "genre": "RPG / Rol / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 312,
        "title": "ONE PIECE: PIRATE WARRIORS 4 Legendary Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 19200,
        "priceSecondary": 11100,
        "pricePrimaryPS4": 19200,
        "priceSecondaryPS4": 11100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1089090/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con ONE PIECE: PIRATE WARRIORS 4 Legendary Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 313,
        "title": "Overcooked! + Overcooked! 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "infantiles",
        "pricePrimary": 13100,
        "priceSecondary": 9400,
        "pricePrimaryPS4": 13100,
        "priceSecondaryPS4": 9400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307qfloPmpI8WsxGaDJX00ygDP-kP3o9I_RFK2iSaUAF3Q8zEL-9k9tgMCZbhiNSjSDNUrA3979J55HkTijrsT0CEwtn9Y.png",
        "description": "Diversión asegurada para toda la familia en Overcooked! + Overcooked! 2. Aventuras coloridas, risas y desafíos para jugadores de todas las edades.",
        "genre": "Familiar / Plataformas / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 315,
        "title": "PAYDAY 2: Crimewave Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 6360,
        "priceSecondary": 3800,
        "pricePrimaryPS4": 6360,
        "priceSecondaryPS4": 3800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/218620/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con PAYDAY 2: Crimewave Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 316,
        "title": "PRAGMATA",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 39600,
        "priceSecondary": 23000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3357650/e32e168b25ed68a0cf6264c220c07e96c2abfb56/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con PRAGMATA. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 317,
        "title": "Ready or Not: Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 34874,
        "priceSecondary": 25100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1144200/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Ready or Not: Digital Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 319,
        "title": "SHADOW OF THE COLOSSUS",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/2319/XtqYrG2LWer39eExYBsh9J5x.png",
        "description": "Embarcate en un viaje inolvidable con SHADOW OF THE COLOSSUS. Narrativa cinemática emocionante, exploración profunda y personajes memorables.",
        "genre": "Aventura / Acción / Cinemático",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 320,
        "title": "Sifu Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2138710/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Sifu Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 325,
        "title": "STAR WARS Jedi: Fallen Order™ Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172380/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con STAR WARS Jedi: Fallen Order™ Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 326,
        "title": "STAR WARS Jedi: Survivor™ Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 12500,
        "priceSecondary": 7200,
        "pricePrimaryPS4": 14300,
        "priceSecondaryPS4": 8300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con STAR WARS Jedi: Survivor™ Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 327,
        "title": "STAR WARS™ Battlefront™ Ultimate Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 3920,
        "priceSecondary": 2400,
        "pricePrimaryPS4": 3920,
        "priceSecondaryPS4": 2400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237980/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con STAR WARS™ Battlefront™ Ultimate Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 328,
        "title": "TEKKEN 8 Season 2 Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 25546,
        "priceSecondary": 18400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg",
        "description": "Combates espectaculares y acción sin descanso en TEKKEN 8 Season 2 Deluxe Edition. Dominá combos letales y enfrentá a rivales en intensos duelos.",
        "genre": "Lucha / Combate / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/0312/aff71a0ced271048f5079b1fcf715bcb45110efc13e9704a.png",
                "id": "328__standard"
            },
            {
                "key": "season2_ultimate",
                "name": "Season 2 Ultimate Edition",
                "pricePrimary": 62646,
                "priceSecondary": 45100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202503/1823/e7103bcfbf01cdf24c7485cdc0b7cddcf3ab1bc66bbb3312.png",
                "id": "328__season2_ultimate"
            }
        ],
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 330,
        "title": "Titanfall™ 2: Standard Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 6700,
        "priceSecondary": 4800,
        "pricePrimaryPS4": 6700,
        "priceSecondaryPS4": 4800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con Titanfall™ 2: Standard Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 331,
        "title": "Watch Dogs 1 + Watch Dogs 2 Gold Editions Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 14500,
        "priceSecondary": 10400,
        "pricePrimaryPS4": 14500,
        "priceSecondaryPS4": 10400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0001/CUSA04459_00/KQ7Sal3VNFaiZ9TuSMV3sMNehmSYewdm.png",
        "description": "Disfrutá de la máxima acción y adrenalina con Watch Dogs 1 + Watch Dogs 2 Gold Editions Bundle. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 337,
        "title": "DOOM (2016)",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 5900,
        "priceSecondary": 4200,
        "pricePrimaryPS4": 5900,
        "priceSecondaryPS4": 4200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379720/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con DOOM (2016). Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 338,
        "title": "DOOM Eternal Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11400,
        "priceSecondary": 6600,
        "pricePrimaryPS4": 11400,
        "priceSecondaryPS4": 6600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
        "description": "Disfrutá de la máxima acción y adrenalina con DOOM Eternal Deluxe Edition. Un título imperdible con gráficos de vanguardia y jugabilidad electrizante.",
        "genre": "Acción / Aventura / Disparos",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 339,
        "title": "Dying Light - Essentials Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202603/0308/63ac1d0e60a2dc6f3536a94100dd02fa934ad4e792dbd862.png",
        "description": "Viví una experiencia aterradora y llena de suspenso en Dying Light - Essentials Edition. Supervivencia al límite, atmósfera opresiva y misterios oscuros por descubrir.",
        "genre": "Terror / Supervivencia / Suspenso",
        "languages": "Español, Inglés",
        "size": "Aprox. 45 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 401,
        "title": "ASTRO BOT",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 39200,
        "priceSecondary": 27400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png",
        "description": "Unite a ASTRO en una colosal aventura espacial a través de más de 50 planetas llenos de diversión, secretos y homenajes a los 30 años de historia de PlayStation, aprovechando al máximo el control DualSense.",
        "genre": "Plataformas 3D / Aventura / Exclusivo PS5",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 39200,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png",
                "id": "401__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 46700,
                "priceSecondary": 33600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1405/ff051a4d51b516ec54e33ffa0eeabcd641632ffc6f5d03d4.png",
                "id": "401__digital_deluxe"
            }
        ]
    },
    {
        "id": 402,
        "title": "Marvel's Spider-Man: Miles Morales Ultimate Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 12400,
        "priceSecondary": 7200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/header.jpg",
        "description": "Descubrí el ascenso de Miles Morales mientras domina nuevos poderes explosivos de bioelectricidad y camuflaje para convertirse en su propio Spider-Man. La Edición Ultimate incluye la historia completa en Nueva York.",
        "genre": "Acción / Superhéroes / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 403,
        "title": "Marvel’s Wolverine Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 48442,
        "priceSecondary": 34900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/2215/a69481c5fa50fe19f42896d84fb7cbf37ab8646801a93322.png",
        "description": "De los creadores de Marvel's Spider-Man (Insomniac Games), encarná a Logan en una historia oscura, visceral y cinematográfica exclusiva para PlayStation 5.",
        "genre": "Acción / Superhéroes / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 404,
        "title": "DEATH STRANDING 2: ON THE BEACH",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 39200,
        "priceSecondary": 27400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/2115/ae183c63bbeb38d05ecce96aa7f693b4a3769a1835020b63.png",
        "description": "Hideo Kojima regresa con la esperada secuela protagonizada por Sam Porter Bridges y Fragile en una misión más allá de la UCA para salvar a la humanidad de la extinción.",
        "genre": "Acción / Aventura Cinemática / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 39200,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/2115/ae183c63bbeb38d05ecce96aa7f693b4a3769a1835020b63.png",
                "id": "404__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 46700,
                "priceSecondary": 33600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202503/0316/45a0dd4b9682d43459606d901be075e645621f5ef52be212.png",
                "id": "404__digital_deluxe"
            }
        ]
    },
    {
        "id": 405,
        "title": "007 First Light - Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 34874,
        "priceSecondary": 25100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202612/1010/19a97b9a9b66fe45886ea17187047d6b5032ad41e043b44b.png",
        "description": "Viví el origen de James Bond en una aventura de espionaje e infiltración creada por IO Interactive (creadores de Hitman). Conseguí tu licencia para matar con gadgets, acción y sigilo.",
        "genre": "Acción / Espionaje / Sigilo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 406,
        "title": "Mafia: The Old Country Definitive Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29892,
        "priceSecondary": 21500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1941540/d06980bb8f41737ca68da8eed40079347db09c84/header.jpg",
        "description": "Descubrí los orígenes del crimen organizado en Mafia: The Old Country, una cruda historia de mafiosos ambientada en el brutal inframundo de la Sicilia de principios del siglo XX.",
        "genre": "Acción / Crimen / Drama Cinematográfico",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 407,
        "title": "Horizon Zero Dawn™ Remastered",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 23200,
        "priceSecondary": 16200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2561580/header.jpg",
        "description": "Explorá un mundo vibrante dominado por colosales máquinas junto a Aloy en esta versión completamente remasterizada para PlayStation 5, que incluye la expansión The Frozen Wilds.",
        "genre": "Acción / RPG / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 408,
        "title": "Rise of the Ronin™",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29900,
        "priceSecondary": 20900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1340990/header.jpg",
        "description": "De los creadores de Nioh y Ninja Gaiden (Team NINJA). Forjá tu propio destino como un guerrero sin amo en el Japón de finales del siglo XIX durante el periodo Bakumatsu.",
        "genre": "RPG de Acción / Mundo Abierto / Samuráis",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29900,
                "priceSecondary": 20900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1340990/header.jpg",
                "id": "408__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 49900,
                "priceSecondary": 35900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0407/da643f7de536950d1c29740cce4576793b3073daef790b8a.png",
                "id": "408__digital_deluxe"
            }
        ]
    },
    {
        "id": 409,
        "title": "HITMAN World of Assassination",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": 28700,
        "priceSecondaryPS4": 16600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1659040/header.jpg",
        "description": "Convertite en el Agente 47 en la colección definitiva que reúne lo mejor de HITMAN 1, HITMAN 2 y HITMAN 3, incluyendo la campaña principal, el modo contratos y el modo Freelancer.",
        "genre": "Sigilo / Acción / Estrategia",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 410,
        "title": "METAL GEAR SOLID V: THE DEFINITIVE EXPERIENCE",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 13900,
        "priceSecondaryPS4": 8100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/0205/xaOrA7ZIur35LkfIzxtOECFv.png",
        "description": "La experiencia definitiva de la obra maestra de Hideo Kojima. Incluye Metal Gear Solid V: Ground Zeroes, The Phantom Pain, Metal Gear Online y todos los contenidos descargables.",
        "genre": "Acción / Sigilo Táctico / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 411,
        "title": "METAL GEAR SOLID: MASTER COLLECTION Vol.1",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 13900,
        "priceSecondaryPS4": 8100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2815/11d0dbc5e72685640d62c9848170615d220d91d690181b82.png",
        "description": "La colección histórica del espionaje táctico: incluye Metal Gear Solid, Metal Gear Solid 2: Sons of Liberty, Metal Gear Solid 3: Snake Eater y los títulos clásicos originales.",
        "genre": "Acción / Sigilo / Clásicos",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 412,
        "title": "Tom Clancy's Ghost Recon Wildlands",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11900,
        "priceSecondary": 8300,
        "pricePrimaryPS4": 11900,
        "priceSecondaryPS4": 8300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/460930/header.jpg",
        "description": "Formá un escuadrón de hasta 4 jugadores o liderá a tu equipo en solitario en un gigantesco mundo abierto de acción táctica militar para desmantelar el cártel de Santa Blanca.",
        "genre": "Disparos Táctico / Mundo Abierto / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 413,
        "title": "Arma Reforger",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29900,
        "priceSecondary": 20900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1874880/header.jpg",
        "description": "Experimentá el combate militar realista de la Guerra Fría en las enormes islas de Everon y Arland. Multijugador táctico masivo y modo Game Master en PlayStation 5.",
        "genre": "Simulación Militar / Disparos / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 414,
        "title": "DayZ",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 29300,
        "priceSecondary": 20500,
        "pricePrimaryPS4": 29300,
        "priceSecondaryPS4": 20500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/221100/header.jpg",
        "description": "¿Cuánto tiempo podrás sobrevivir en un mundo postapocalíptico plagado de infectados y otros sobrevivientes? Explorá un mapa de 230 km² sin reglas ni puntos de control.",
        "genre": "Supervivencia / Mundo Abierto / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 415,
        "title": "Control Ultimate Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 6200,
        "priceSecondary": 3600,
        "pricePrimaryPS4": 6200,
        "priceSecondaryPS4": 3600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
        "description": "Ganador de más de 80 premios internacionales. Dominá habilidades telequinéticas sobrenaturales y armamento modificable con Jesse Faden. Incluye el juego base y las expansiones La Fundación y AWE.",
        "genre": "Acción Sobrenatural / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 417,
        "title": "Just Cause 3: XXL Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 4000,
        "priceSecondary": 2800,
        "pricePrimaryPS4": 4000,
        "priceSecondaryPS4": 2800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/225540/header.jpg",
        "description": "Desatá el caos absoluto con Rico Rodríguez en la isla mediterránea de Medici. La Edición XXL incluye el juego completo más el pase de expansión Tierra, Mar y Aire y armas exclusivas.",
        "genre": "Acción / Mundo Abierto / Explosiones",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 418,
        "title": "Mad Max",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7300,
        "priceSecondary": 5100,
        "pricePrimaryPS4": 7300,
        "priceSecondaryPS4": 5100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/234140/header.jpg",
        "description": "Convertite en Mad Max, el guerrero solitario en un mundo postapocalíptico salvaje donde los autos son la clave de la supervivencia. Construí tu máquina de guerra definitiva, el Magnum Opus.",
        "genre": "Acción / Mundo Abierto / Combate Vehicular",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 419,
        "title": "Sleeping Dogs™ Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8200,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 8200,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/307690/header.jpg",
        "description": "Infiltrate en las peligrosas Tríadas de Hong Kong como el policía encubierto Wei Shen. Combates cuerpo a cuerpo brutales, tiroteos cinematográficos, carreras callejeras y los 24 DLC incluidos.",
        "genre": "Acción / Mundo Abierto / Artes Marciales",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 420,
        "title": "Wolfenstein: Alt History Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 14300,
        "priceSecondary": 10000,
        "pricePrimaryPS4": 14300,
        "priceSecondaryPS4": 10000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/0617/IyQxwa0g5juCEUla4YWzQqkF.png",
        "description": "La colección completa de 4 juegos de la aclamada saga FPS de Bethesda: incluye Wolfenstein: The New Order, Wolfenstein: The Old Blood, Wolfenstein II: The New Colossus y Wolfenstein: Youngblood.",
        "genre": "Disparos en Primera Persona / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 421,
        "title": "Bully (Canis Canem Edit)",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 10600,
        "priceSecondaryPS4": 6100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0001/CUSA02389_00/xHAziVxDjR4Y3XVGxafPAt2W0Olb4cUp.png",
        "description": "El legendario clásico de Rockstar Games en PlayStation. Acompañá al rebelde adolescente Jimmy Hopkins mientras escala en la jerarquía social de la corrupta Academia Bullworth.",
        "genre": "Acción / Aventura / Clásico de Rockstar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 422,
        "title": "The Warriors®",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11000,
        "priceSecondary": 7700,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP1004/CUSA03515_00/Uqzi77fB6sYXGujSKLVUYcvA4Wgvb4li.png",
        "description": "El icónico brawler callejero de Rockstar Games basado en la película de culto de 1979. Abrite paso a golpes por las calles de Nueva York de regreso a Coney Island en solitario o cooperativo.",
        "genre": "Acción / Peleas Callejeras / Clásico de Rockstar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 425,
        "title": "Assassin’s Creed® The Ezio Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 14300,
        "priceSecondary": 10000,
        "pricePrimaryPS4": 14300,
        "priceSecondaryPS4": 10000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0001/CUSA05008_00/4M2SL5I24y6PCYbyFpQJOGzq14NJXGsw.png",
        "description": "Hacé historia como el legendario Maestro Asesino Ezio Auditore da Firenze. Incluye las campañas remasterizadas de Assassin's Creed II, Assassin's Creed La Hermandad y Assassin's Creed Revelations con todos sus DLC.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 426,
        "title": "Assassin's Creed Odyssey",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 25546,
        "priceSecondaryPS4": 18400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
        "description": "Escribí tu propia odisea épica en la Antigua Grecia. La Gold Edition incluye el juego completo, el Pase de Temporada con dos grandes expansiones y Assassin's Creed III Remastered.",
        "genre": "RPG de Acción / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
                "id": "426__standard"
            },
            {
                "id": "426__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 7600,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/cdn/EP0001/CUSA12041_00/GVmA6CvvOJfjkQsXB7bbhnMQsfNfJfgp.png"
            }
        ]
    },
    {
        "id": 427,
        "title": "Assassin's Creed® Unity",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 9600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 9600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289650/header.jpg",
        "description": "Ambientado en París durante la Revolución Francesa de 1789. Dominá el sistema de parkour más fluido de la saga junto a Arno Dorian en modo historia o cooperativo online.",
        "genre": "Acción / Parkour / Sigilo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 428,
        "title": "Assassin’s Creed® Syndicate",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/368500/header.jpg",
        "description": "Londres, 1868. En plena Revolución Industrial, liderá a los mellizos asesinos Jacob y Evie Frye para liberar la ciudad del control templario.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 429,
        "title": "Assassin's Creed Rogue Remastered",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7700,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202011/2414/copGTNiYBEI8pQ4lb2LAeCsO.png",
        "description": "Viví el capítulo más oscuro de la franquicia en la piel de Shay Patrick Cormac, un joven asesino que tras una traición se convierte en el más temido cazador Templario.",
        "genre": "Acción / Combate Naval / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 430,
        "title": "FAR CRY 5",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 15200,
        "priceSecondary": 8800,
        "pricePrimaryPS4": 15200,
        "priceSecondaryPS4": 8800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/552520/header.jpg",
        "description": "Bienvenido a Hope County, Montana. Liderá la resistencia para liberar a la comunidad de una secta fanática del fin del mundo conocida como La Puerta del Edén y su líder Joseph Seed.",
        "genre": "Disparos en Primera Persona / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 431,
        "title": "FAR CRY® 6 Gold Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11130,
        "priceSecondary": 8000,
        "pricePrimaryPS4": 11130,
        "priceSecondaryPS4": 8000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg",
        "description": "Adentrate en el paraíso tropical congelado en el tiempo de Yara y enfrentá al dictador Antón Castillo. La Gold Edition incluye el juego completo más el Pase de Temporada (con los 3 episodios de villanos y Far Cry 3 Blood Dragon).",
        "genre": "Disparos en Primera Persona / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 432,
        "title": "Far Cry 4 - Gold Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/298110/731cff7e53820cb83436f93bfa86e493f6a0af45/header.jpg",
        "description": "Oculto en la imponente cordillera del Himalaya se encuentra Kyrat, un país gobernado por el excéntrico tirano Pagan Min. La Gold Edition incluye el juego base y el Pase de Temporada completo.",
        "genre": "Disparos en Primera Persona / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 433,
        "title": "Far Cry Primal",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 10400,
        "priceSecondary": 6000,
        "pricePrimaryPS4": 10400,
        "priceSecondaryPS4": 6000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0082/CUSA12031_00/weJ4jcOJffCFNa15KgMxk1lE0dQlz0cg.png",
        "description": "Bienvenido a la Edad de Piedra (10.000 a. C.), una era de peligro extremo donde los mamuts gigantes y los tigres dientes de sable dominaban la Tierra. Domá bestias salvajes y liderá a tu tribu.",
        "genre": "Acción / Supervivencia / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 434,
        "title": "Watch Dogs: Legion - Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 25546,
        "priceSecondary": 18400,
        "pricePrimaryPS4": 25546,
        "priceSecondaryPS4": 18400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2239550/header.jpg",
        "description": "Reclutá y jugá con literalmente cualquier habitante de un Londres futurista para armar la resistencia de DedSec. La Deluxe Edition incluye el pack London Dissident y el operativo Lynx.",
        "genre": "Acción / Mundo Abierto / Hackeo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 435,
        "title": "DARK SOULS™: REMASTERED",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 20700,
        "priceSecondary": 14500,
        "pricePrimaryPS4": 20700,
        "priceSecondaryPS4": 14500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP1018/CUSA08469_00/aLcrEmFtgB80apqsb02vipBzyLhVi8nI.png",
        "description": "Entonces llegó el Fuego. Volvé a experimentar el legendario juego de FromSoftware que definió un género entero. Incluye el juego principal remasterizado a 60 FPS y el DLC Artorias of the Abyss.",
        "genre": "RPG de Acción / Soulslike",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 436,
        "title": "DARK SOULS™ II: Scholar of the First Sin",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 20700,
        "priceSecondary": 14500,
        "pricePrimaryPS4": 20700,
        "priceSecondaryPS4": 14500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/335300/header.jpg",
        "description": "La versión definitiva de Dark Souls II en el reino maldito de Drangleic. Incluye gráficos mejorados, nueva ubicación de enemigos y las tres coronas perdidas (los 3 DLC oficiales).",
        "genre": "RPG de Acción / Soulslike",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 437,
        "title": "DARK SOULS™ III",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 29900,
        "priceSecondary": 20900,
        "pricePrimaryPS4": 29900,
        "priceSecondaryPS4": 20900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
        "description": "Mientras las brasas se apagan y el mundo cae en la ruina, adentrate en un universo colosal de jefes inolvidables y combates intensos dirigidos por Hidetaka Miyazaki.",
        "genre": "RPG de Acción / Soulslike",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 438,
        "title": "Diablo® IV - Standard Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg",
        "description": "Unite a la lucha por Santuario en el RPG de acción definitivo de Blizzard. Enfrentá a las hordas de Lilith con miles de habilidades, mazmorras infinitas y botín legendario.",
        "genre": "RPG de Acción / Hack and Slash / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 439,
        "title": "The Elder Scrolls V: Skyrim Special Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 10100,
        "priceSecondary": 7100,
        "pricePrimaryPS4": 10100,
        "priceSecondaryPS4": 7100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
        "description": "Ganador de más de 200 premios a Juego del Año. Skyrim Special Edition da vida a la fantasía épica con gráficos remasterizados y las tres expansiones oficiales: Dawnguard, Hearthfire y Dragonborn.",
        "genre": "RPG / Mundo Abierto / Fantasía Épica",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 440,
        "title": "Nioh 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 25500,
        "priceSecondary": 17900,
        "pricePrimaryPS4": 25500,
        "priceSecondaryPS4": 17900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1325200/header.jpg",
        "description": "Dominá las artes letales de los samuráis como un guerrero mitad humano y mitad Yokai sobrenatural en este desafiante RPG de acción ambientado en el brutal periodo Sengoku de Japón.",
        "genre": "RPG de Acción / Samuráis / Soulslike",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 441,
        "title": "Lords of the Fallen",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 11400,
        "priceSecondary": 6600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2307/5b5caedff1afc1f8e36bafb49abe2a55baf873e0fd84fcd8.png",
        "description": "Un vasto mundo interconectado te espera en este nuevo RPG de acción de fantasía oscura en Unreal Engine 5. Viajá entre los reinos de los vivos (Axiom) y de los muertos (Umbral) para derrocar al dios demonio Adyr.",
        "genre": "RPG de Acción / Fantasía Oscura / Soulslike",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11400,
                "priceSecondary": 6600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2307/5b5caedff1afc1f8e36bafb49abe2a55baf873e0fd84fcd8.png",
                "id": "441__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2308/e3e15c28b56aa40ea81bd6cd0218a056cbad1b6867793c80.png",
                "id": "441__deluxe"
            }
        ]
    },
    {
        "id": 443,
        "title": "KINGDOM HEARTS HD 1.5 + 2.5 ReMIX",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 25500,
        "priceSecondary": 17900,
        "pricePrimaryPS4": 25500,
        "priceSecondaryPS4": 17900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2552430/header.jpg",
        "description": "Colección esencial que reúne 6 experiencias inolvidables de Kingdom Hearts junto a Sora, Donald y Goofy recorriendo los mundos clásicos de Disney y Pixar.",
        "genre": "RPG de Acción / Disney & Square Enix",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 444,
        "title": "Lost Soul Aside™",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 28700,
        "priceSecondary": 20100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0102/CUSA03856_00/uincMhd4YSCSmAXNaYHlMlTsKxcBuGg4.png",
        "description": "Embarcate en una odisea épica junto a Kazer y su simbionte Arena en un juego de acción ultrarrápido y estilizado exclusivo de PlayStation Studios.",
        "genre": "RPG de Acción / Hack and Slash",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 445,
        "title": "DRAGON BALL Z: KAKAROT DAIMA EDITION",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 25500,
        "priceSecondary": 17900,
        "pricePrimaryPS4": 25500,
        "priceSecondaryPS4": 17900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/851850/header.jpg",
        "description": "Reviví la historia completa de Gokú y los Guerreros Z en DRAGON BALL Z: KAKAROT más la nueva aventura inspirada en el Reino Demoníaco de Dragon Ball DAIMA.",
        "genre": "RPG de Acción / Anime / Lucha",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 446,
        "title": "NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 27300,
        "priceSecondaryPS4": 19100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
        "description": "Celebrá el 20° aniversario del anime de Naruto con el plantel de luchadores más grande de toda la saga STORM (más de 130 ninjas). Incluye voces en Español Latino y el Pase de Temporada.",
        "genre": "Lucha / Anime / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
                "id": "446__standard"
            },
            {
                "id": "446__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 26500,
                "priceSecondary": 15400,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg"
            }
        ]
    },
    {
        "id": 447,
        "title": "NARUTO SHIPPUDEN: Ultimate Ninja STORM Legacy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 29900,
        "priceSecondary": 17300,
        "pricePrimaryPS4": 29900,
        "priceSecondaryPS4": 17300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0700/CUSA06417_00/C4VX5QgxOcdZOEZOr3tW7ELZer3Y9nGC.png",
        "description": "El paquete definitivo con los 4 juegos completos de la serie: Ultimate Ninja STORM 1, STORM 2, STORM 3 Full Burst y STORM 4 Road to Boruto en una sola edición.",
        "genre": "Lucha / Anime / Colección 4 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 448,
        "title": "CAPTAIN TSUBASA 2: WORLD FIGHTERS",
        "platforms": [
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 48400,
        "priceSecondary": 33900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/1220/3baa1b25be4a2b2da1874ffef6e71eb833fb2df0e9f73a35.png",
        "description": "Oliver Atom y las selecciones juveniles del mundo regresan a la cancha con supertiroteos espectaculares, nuevas selecciones internacionales y duelos llenos de adrenalina en PS5.",
        "genre": "Deportes / Fútbol Arcade / Anime",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 450,
        "title": "TEKKEN 7 - Originals Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/389730/header.jpg",
        "description": "Viví el épico desenlace del clan Mishima. La Originals Edition incluye el juego completo de TEKKEN 7 más 12 personajes legendarios adicionales de DLC.",
        "genre": "Lucha / Arcade",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11872,
                "priceSecondary": 8500,
                "image": "https://image.api.playstation.com/cdn/UP0700/CUSA05972_00/4yfeeKKfJdD5WzDQsoiM3xrcqPlpDLm7.png",
                "id": "450__standard"
            },
            {
                "key": "definitive",
                "name": "Definitive Edition",
                "pricePrimary": 20670,
                "priceSecondary": 14900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202111/0900/tnJcV1aI2q86pNHyyoXb8Py8.png",
                "id": "450__definitive"
            }
        ],
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 451,
        "title": "UFC™ 6 Ultimate Edition",
        "platforms": [
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 43672,
        "priceSecondary": 31400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202604/2216/83baec5746075ec3e379c096dfe68111095c91cb7139a633.png",
        "description": "Subí al Octágono con el sistema de daño real y sumisiones fluidas más avanzado en PlayStation 5. La Ultimate Edition incluye peleadores legendarios y lotes de alter egos exclusivos.",
        "genre": "Deportes / Artes Marciales Mixtas (MMA)",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 452,
        "title": "The Crew™ Motorfest Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 14310,
        "priceSecondary": 10300,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2698940/header.jpg",
        "description": "Bienvenido al Motorfest en la paradisíaca isla de O'ahu, Hawái. Coleccioná más de 600 vehículos entre superdeportivos, clásicos, motos, lanchas y aviones en mundo abierto.",
        "genre": "Carreras / Mundo Abierto / Festival Automovilístico",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 453,
        "title": "The Crew® 2 Special Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 11024,
        "priceSecondary": 7900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/646910/header.jpg",
        "description": "Recorré todo el mapa de los Estados Unidos por tierra, mar y aire sin pantallas de carga. Cambiá al instante entre autos de calle, todoterrenos, lanchas rápidas y aviones acrobáticos.",
        "genre": "Carreras / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11024,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2708/28833b618429cfe5f65d24ea11933ae62e3308ea7d2015be.png",
                "id": "453__standard"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 17066,
                "priceSecondary": 12300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1613/a1eXEcc7kQdiuQDsUYfDhq2k.png",
                "id": "453__gold"
            }
        ],
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 455,
        "title": "SILENT HILL f",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 12500,
        "priceSecondary": 7200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0704/e81b1e0b80b2001d8a5070c5c465cbc7246e02d1da39fe76.png",
        "description": "Una nueva historia de terror psicológico ambientada en el Japón de los años 60, escrita por Ryukishi07. Encontrá la belleza en el terror mientras una niebla siniestra consume el pueblo de Ebisugaoka.",
        "genre": "Terror Psicológico / Supervivencia",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": true,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 12500,
                "priceSecondary": 7200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0704/e81b1e0b80b2001d8a5070c5c465cbc7246e02d1da39fe76.png",
                "id": "455__standard"
            },
            {
                "id": "455__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0614/a01c437341a76a26b82895aa2028f53bafe73a787383ca63.png"
            }
        ]
    },
    {
        "id": 456,
        "title": "The Quarry - Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 9116,
        "priceSecondary": 6600,
        "pricePrimaryPS4": 8162,
        "priceSecondaryPS4": 5900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202109/0918/3fCbQEdSfvtpcrqESCX7e0gA.png",
        "description": "De los creadores de Until Dawn. Al caer el sol en el último día del campamento de verano de Hackett's Quarry, cada decisión que tomes determinará quién vive y quién muere. Modo cooperativo local y online.",
        "genre": "Terror Cinematográfico / Decisiones",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 457,
        "title": "Phasmophobia",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 16100,
        "priceSecondary": 11300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg",
        "description": "El fenómeno mundial de investigación paranormal llega a PlayStation 5. Entrá con hasta 4 amigos a lugares embrujados utilizando equipamiento real de cazafantasmas para identificar a la entidad antes de que ataque.",
        "genre": "Terror Psicológico / Cooperativo Online",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 458,
        "title": "THE FOREST",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 8200,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 8200,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/242760/header.jpg",
        "description": "Como único sobreviviente de un accidente de avión comercial, debés construir refugios, fabricar armas y explorar oscuras cavernas para sobrevivir a una sociedad de mutantes caníbales en solitario o cooperativo.",
        "genre": "Supervivencia / Terror / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 460,
        "title": "Dead Island Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 5400,
        "priceSecondary": 3800,
        "pricePrimaryPS4": 5400,
        "priceSecondaryPS4": 3800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307T0vPiiGfDpR_Ni5Un5FbQVxwIajUBC9pqjcdLh9pMc8bG6HiVSuqpR8SdJ-_6AiJMKhnX2j6QenTHzFrxWKIJ0X4Sdx.png",
        "description": "El paraíso tropical se convierte en el infierno total tras un brote zombi en la isla de Banoi. Despedazá hordas de infectados con armas cuerpo a cuerpo modificadas en solitario o cooperativo de 4 jugadores.",
        "genre": "Acción / Zombis / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 461,
        "title": "Stray",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 17100,
        "priceSecondary": 12000,
        "pricePrimaryPS4": 17100,
        "priceSecondaryPS4": 12000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg",
        "description": "Perdido, solo y separado de su familia, un gato callejero debe desentrañar un antiguo misterio para escapar de una ciberciudad olvidada con la ayuda del pequeño dron B-12.",
        "genre": "Aventura / Exploración / Cyberpunk",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 462,
        "title": "Sackboy: A Big Adventure",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 26100,
        "priceSecondary": 15100,
        "pricePrimaryPS4": 27000,
        "priceSecondaryPS4": 18900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1599660/header.jpg",
        "description": "El icónico héroe de PlayStation, Sackboy, vuelve a la acción en una gigantesca aventura de plataformas 3D ideal para jugar solo o hasta 4 jugadores en pantalla compartida y online.",
        "genre": "Plataformas 3D / Familiar / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 26100,
                "priceSecondary": 15100,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1599660/header.jpg",
                "id": "462__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 28500,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/2912/22iZlOcD9QSCuGoq6Mt1mkel.png",
                "id": "462__digital_deluxe"
            }
        ]
    },
    {
        "id": 463,
        "title": "Gran Turismo 7",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 28500,
        "priceSecondary": 20500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": true,
        "oldPricePrimary": 39000,
        "discount": "-23%",
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
        "description": "El simulador de conducción real definitivo en PlayStation. Más de 400 autos, circuitos legendarios, modo Campaña GT, tuning y carreras online.",
        "genre": "Carreras / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition (PS5)",
                "pricePrimary": 28500,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
                "id": "463__standard"
            },
            {
                "key": "standard_ps4",
                "name": "Standard Edition (PS4)",
                "pricePrimary": 20800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
                "id": "463__standard_ps4"
            },
            {
                "key": "25th_anniversary_deluxe",
                "name": "25th Anniversary Digital Deluxe Edition",
                "pricePrimary": 39600,
                "priceSecondary": 23000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0710/f6af4f523c9237bf301d969d188e1a5cfd592d923cb3d1cc.png",
                "id": "463__25th_anniversary_deluxe"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 465,
        "title": "Gang Beasts",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 10100,
        "priceSecondary": 7100,
        "pricePrimaryPS4": 10100,
        "priceSecondaryPS4": 7100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/285900/header.jpg",
        "description": "El desopilante juego multijugador de peleas gelatinosas y físicas absurdas. Empujá, agarrá y lanzá a tus amigos en escenarios llenos de trampas tanto en consola local como online.",
        "genre": "Peleas Multijugador / Fiesta / Familiar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 467,
        "title": "Teenage Mutant Ninja Turtles: Shredder's Revenge",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11900,
        "priceSecondary": 8300,
        "pricePrimaryPS4": 11900,
        "priceSecondaryPS4": 8300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1361510/header.jpg",
        "description": "¡Leonardo, Michelangelo, Donatello y Raphael regresan junto a Abril y el Maestro Splinter en un espectacular beat 'em up arcade con modo cooperativo local y online de hasta 6 jugadores!",
        "genre": "Arcade Beat 'em up / Cooperativo hasta 6 Jugadores",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 468,
        "title": "Assassin's Creed Black Flag Resynced",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 44800,
        "priceSecondary": 26000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202603/1215/0962bc91a4952e6433367fcfec38b7e0655c6bd29b431712.png",
        "description": "La legendaria aventura pirata de Edward Kenway regresa completamente renovada para PlayStation 5 con gráficos next-gen y batallas navales épicas.",
        "genre": "Acción / Aventura / Piratas",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 469,
        "title": "Assassin's Creed Shadows",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202412/2018/6d3fddf363563ef352c729c8f5077056ab342fd0a9daae9b.png",
        "description": "Explorá el Japón feudal como la shinobi Naoe y el legendario samurái Yasuke en una historia épica de sigilo, combate y mundo abierto.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202412/2018/6d3fddf363563ef352c729c8f5077056ab342fd0a9daae9b.png",
                "id": "469__standard"
            },
            {
                "id": "469__premium",
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 48900,
                "priceSecondary": 28400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2815/823fe7dc9bccf2a6158871332fc63409e0b4671613a275c0.png"
            }
        ]
    },
    {
        "id": 470,
        "title": "Assassin's Creed Mirage",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1718/phwiQjbJddEg979YucUoP3Vr.png",
        "description": "Volvé a las raíces clásicas de la saga en la Bagdad del siglo IX encarnando a Basim en una aventura centrada en el sigilo y el parkour.",
        "genre": "Acción / Aventura / Sigilo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1718/phwiQjbJddEg979YucUoP3Vr.png",
                "id": "470__standard"
            },
            {
                "key": "master_assassin",
                "name": "Master Assassin Edition",
                "pricePrimary": 27700,
                "priceSecondary": 16100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202310/1616/d14eefb1f917461bb74c9ef9c823cffe6cf2b41b732a16b4.png",
                "id": "470__master_assassin"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18300,
                "priceSecondary": 13200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2714/d7a1f9339c13b4284fcba2acd8d5e4ba2867fa6ef3b8b857.png",
                "id": "470__deluxe"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 471,
        "title": "Assassin's Creed Origins",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 4770,
        "priceSecondaryPS4": 3400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
        "description": "Descubrí los orígenes de la Hermandad de los Asesinos en el Antiguo Egipto con el juego completo y todas sus expansiones.",
        "genre": "Acción / RPG / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 10600,
                "priceSecondary": 6100,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
                "id": "471__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 11900,
                "priceSecondary": 8600,
                "image": "https://image.api.playstation.com/cdn/JP0001/CUSA05640_00/cA59ncBqS6twiLeNgBLxMJ8Kc0elKZhR.png",
                "id": "471__deluxe"
            },
            {
                "id": "471__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 4700,
                "priceSecondary": 2700,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg"
            }
        ]
    },
    {
        "id": 472,
        "title": "Assassin's Creed III Remastered",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11600,
        "priceSecondary": 6700,
        "pricePrimaryPS4": 11600,
        "priceSecondaryPS4": 6700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/911400/header.jpg",
        "description": "Reviví la Revolución Americana con Connor en versión remasterizada con mejoras gráficas y todo el contenido descargable.",
        "genre": "Acción / Aventura / Historia",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 473,
        "title": "Assassin's Creed Triple Pack: Black Flag, Unity, Syndicate",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 23700,
        "priceSecondary": 13700,
        "pricePrimaryPS4": 23700,
        "priceSecondaryPS4": 13700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/242050/header.jpg",
        "description": "Tres grandes clásicos de Assassin's Creed en un solo pack: Black Flag, Unity y Syndicate.",
        "genre": "Acción / Aventura / Colección 3 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 474,
        "title": "Alan Wake 2 Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 17596,
        "priceSecondary": 12700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202305/2420/c3daf3037feb797d9e71b81618e3b5ff3ff1f9609db5a4a2.png",
        "description": "La premiada obra maestra de terror psicológico de Remedy. Incluye el juego base y las expansiones Night Springs y The Lake House.",
        "genre": "Survival Horror / Suspenso / Historia",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 475,
        "title": "CONTROL Resonant",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 47600,
        "priceSecondary": 27600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3669870/dea88cff595dbbf2bf6eb2a306dca9b80c6871ee/header_alt_assets_0.jpg",
        "description": "La nueva entrega del universo de Control para PlayStation 5, con poderes telequinéticos renovados y misterios paranormales.",
        "genre": "Acción / Sobrenatural / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 476,
        "title": "Crash Bandicoot Bundle: N. Sane Trilogy + CTR Nitro-Fueled",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 7700,
        "priceSecondary": 4500,
        "pricePrimaryPS4": 7700,
        "priceSecondaryPS4": 4500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307iJs-Ep_n_cx8jipRTakObh2Ve0GnSyyvGGHvZRgjlPMcjzP0LBCIq2qEkPZrNrJLxAeAkjbsLuuvKVtv1A74WIY0lMp.png",
        "description": "Pack imperdible con la trilogía remasterizada de Crash Bandicoot más Crash Team Racing Nitro-Fueled.",
        "genre": "Plataformas / Carreras / Familiar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 477,
        "title": "Crash Team Racing Nitro-Fueled + Spyro Game Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 7700,
        "priceSecondary": 4500,
        "pricePrimaryPS4": 7700,
        "priceSecondaryPS4": 4500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0002/CUSA13795_00/NArMrNBkoQP6JFiyxllNL4F3YzEj52qQ.png",
        "description": "Dos clásicos remasterizados en un solo pack: carreras a toda velocidad con Crash y las aventuras de Spyro.",
        "genre": "Carreras / Plataformas / Familiar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 478,
        "title": "DOOM: The Dark Ages",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 25546,
        "priceSecondary": 18400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/346673e154a94c7d1dba15de4040b8f148dd3aafda800100.png",
        "description": "La brutal precuela de DOOM (2016) y DOOM Eternal. Empuñá el Escudo Sierra y desatá la furia del Slayer en una guerra medieval contra el Infierno.",
        "genre": "Acción / FPS / Fantasía Oscura",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/346673e154a94c7d1dba15de4040b8f148dd3aafda800100.png",
                "id": "478__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/5a9411754439a02d29f43dc71e6a5a953a087111c863d381.png",
                "id": "478__premium"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 479,
        "title": "DRAGON BALL FighterZ",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 16536,
        "priceSecondaryPS4": 11900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
        "description": "El espectacular juego de peleas 3v3 de Dragon Ball con gráficos idénticos al anime y el FighterZ Pass incluido.",
        "genre": "Lucha / Anime / 2.5D",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "FighterZ Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
                "id": "479__standard"
            },
            {
                "key": "legendary",
                "name": "Legendary Edition",
                "pricePrimary": 26900,
                "priceSecondary": 19400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1611/ac1ad581df4da9bb4610aa8e468162cfa483d715a233ed83.png",
                "id": "479__legendary"
            }
        ]
    },
    {
        "id": 480,
        "title": "Dragon Ball Xenoverse: Time Travel Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/323470/header.jpg",
        "description": "Creá tu propio patrullero del tiempo y protegé la historia de Dragon Ball junto a Trunks y Goku, con pase de temporada incluido.",
        "genre": "Lucha / RPG / Anime",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 481,
        "title": "EA STAR WARS Triple Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 7700,
        "priceSecondary": 4500,
        "pricePrimaryPS4": 7700,
        "priceSecondaryPS4": 4500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172380/header.jpg",
        "description": "Incluye STAR WARS Jedi: Fallen Order, STAR WARS Battlefront II Celebration Edition y STAR WARS: Squadrons.",
        "genre": "Acción / Aventura / Colección 3 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 482,
        "title": "Far Cry 3 Classic Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 9646,
        "priceSecondary": 6900,
        "pricePrimaryPS4": 9646,
        "priceSecondaryPS4": 6900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220240/3848aafeb6e5cff40cbf6210c34413f3034150da/header.jpg",
        "description": "El clásico inolvidable de la saga Far Cry en las Islas Rook frente al icónico villano Vaas Montenegro.",
        "genre": "Acción / FPS / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 483,
        "title": "Far Cry New Dawn",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 5000,
        "priceSecondary": 2900,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
        "description": "Sumergite en un condado de Hope postapocalíptico lleno de color, acción cooperativa y contenido Deluxe.",
        "genre": "Acción / FPS / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Deluxe Edition",
                "pricePrimary": 5000,
                "priceSecondary": 2900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
                "id": "483__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 15700,
                "priceSecondary": 11300,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/2UliuhY999uIn5XE2TU3Ao02enmAQLoA.png",
                "id": "483__complete"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 19600,
                "priceSecondary": 14100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/bIbEMffR43bVPOG9o4S3DEwtsxAsccEv.png",
                "id": "483__ultimate"
            }
        ]
    },
    {
        "id": 484,
        "title": "Five Nights at Freddy's: Security Breach",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 20670,
        "priceSecondary": 14900,
        "pricePrimaryPS4": 20670,
        "priceSecondaryPS4": 14900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/747660/header.jpg",
        "description": "Sobreviví a una noche encerrado en el Mega Pizzaplex de Freddy Fazbear escapando de los animatrónicos.",
        "genre": "Terror / Supervivencia / Sigilo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 485,
        "title": "KINGDOM HEARTS All-In-One Package",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 44800,
        "priceSecondary": 26000,
        "pricePrimaryPS4": 44800,
        "priceSecondaryPS4": 26000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2552450/header.jpg",
        "description": "La saga completa de Kingdom Hearts en un solo paquete: HD 1.5 + 2.5 ReMIX, HD 2.8 y Kingdom Hearts III.",
        "genre": "RPG de Acción / Aventura / Colección",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 486,
        "title": "LEGO Harry Potter Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 7000,
        "priceSecondaryPS4": 4100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2950340/header.jpg",
        "description": "Viví los 7 años en Hogwarts con humor LEGO en una colección remasterizada ideal para jugar solo o de a dos.",
        "genre": "Aventura / Familiar / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 487,
        "title": "LEGO Marvel Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 10600,
        "priceSecondaryPS4": 6100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/249130/header.jpg",
        "description": "Tres juegos completos de LEGO Marvel: Super Heroes 1, Super Heroes 2 y LEGO Marvel's Avengers con todos sus DLC.",
        "genre": "Aventura / Superhéroes / Colección 3 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 488,
        "title": "Marvel's Guardians of the Galaxy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 10600,
        "priceSecondary": 6100,
        "pricePrimaryPS4": 10600,
        "priceSecondaryPS4": 6100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1088850/bdbf8be37e665ba0e6f44111e3665d280f13ed16/header.jpg",
        "description": "Liderá a los Guardianes de la Galaxia como Star-Lord en una historia original llena de humor, música ochentosa y acción.",
        "genre": "Acción / Aventura / Superhéroes",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 489,
        "title": "METAL GEAR SOLID: MASTER COLLECTION Vol.2",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 39220,
        "priceSecondary": 28200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3859630/31d5f5ef4a143bf915429e307f37cab6e2939678/header.jpg",
        "description": "El segundo volumen de la colección maestra de Metal Gear Solid optimizado para PlayStation 5.",
        "genre": "Acción / Sigilo / Colección",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 490,
        "title": "NBA 2K27",
        "platforms": [
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4356430/9152438fde7de9f4c20b4fd9072ba69f844dacab/header.jpg",
        "description": "La nueva temporada del mejor simulador de básquet en PlayStation 5 con Mi CARRERA, MyTEAM y plantillas actualizadas.",
        "genre": "Deportes / Básquet / Competitivo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 491,
        "title": "Need for Speed Hot Pursuit Remastered",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 4800,
        "priceSecondary": 2800,
        "pricePrimaryPS4": 4800,
        "priceSecondaryPS4": 2800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1328660/header.jpg",
        "description": "Sentí la adrenalina de las persecuciones policiales a alta velocidad como corredor o policía con juego cruzado online.",
        "genre": "Carreras / Arcade / Persecuciones",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 492,
        "title": "Overcooked! All You Can Eat",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 15794,
        "priceSecondary": 11400,
        "pricePrimaryPS4": 15794,
        "priceSecondaryPS4": 11400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1243830/header.jpg",
        "description": "Overcooked! 1 y 2 completamente remasterizados con todos sus DLCs, nuevos niveles y multijugador online cooperativo.",
        "genre": "Cooperativo / Familiar / Fiesta",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 493,
        "title": "Plants vs. Zombies: Garden Warfare 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1922560/header.jpg",
        "description": "La batalla por Suburbia crece a lo grande con nuevos personajes, modos cooperativos y pantalla dividida.",
        "genre": "Acción / Disparos / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 494,
        "title": "Plants vs. Zombies: Replanted",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 13356,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 13356,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3654560/2a3015b525e5d4da6d2c1a517d0a8c1504b1eee8/header.jpg",
        "description": "El regreso renovado del clásico Plants vs. Zombies adaptado para consolas PlayStation.",
        "genre": "Estrategia / Tower Defense / Familiar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 495,
        "title": "Red Dead Redemption",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": 21000,
        "priceSecondaryPS4": 12200,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2668510/header.jpg",
        "description": "Viví la épica historia de John Marston en el Salvaje Oeste e incluye la expansión de zombis Undead Nightmare.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 496,
        "title": "Resident Evil Triple Pack",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 14734,
        "priceSecondary": 10600,
        "pricePrimaryPS4": 14734,
        "priceSecondaryPS4": 10600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/221040/header.jpg",
        "description": "Tres clásicos de la saga en un solo pack: Resident Evil 4, Resident Evil 5 y Resident Evil 6.",
        "genre": "Terror / Acción / Colección 3 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 497,
        "title": "Sonic Frontiers",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 13900,
        "priceSecondaryPS4": 8100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237320/header.jpg",
        "description": "Corré libremente por las Islas Starfall en la mayor aventura de zona abierta de Sonic a toda velocidad.",
        "genre": "Aventura / Plataformas / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 498,
        "title": "Sonic Mania",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 10070,
        "priceSecondary": 7300,
        "pricePrimaryPS4": 10070,
        "priceSecondaryPS4": 7300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/584400/header.jpg",
        "description": "La celebración definitiva del Sonic clásico en 2D con zonas icónicas remasterizadas y niveles completamente nuevos.",
        "genre": "Plataformas / Retro / 2D",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 499,
        "title": "Sonic Racing: CrossWorlds",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": 25546,
        "priceSecondaryPS4": 18400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2486820/05bd63661af5e8786b51aed30931af5012f8b762/header_alt_assets_20.jpg",
        "description": "Competí a toda velocidad a través de dimensiones cambiantes en el nuevo juego de carreras de Sonic y sus amigos.",
        "genre": "Carreras / Arcade / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2486820/05bd63661af5e8786b51aed30931af5012f8b762/header_alt_assets_20.jpg",
                "id": "499__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 29000,
                "priceSecondary": 20900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/1807/ae75bea0a40eecfeb2610d970cc4e5b344153bc314b2d546.png",
                "id": "499__digital_deluxe"
            }
        ]
    },
    {
        "id": 500,
        "title": "STAR WARS Jedi Bundle Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 18020,
        "priceSecondary": 13000,
        "pricePrimaryPS4": 18020,
        "priceSecondaryPS4": 13000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
        "description": "La historia completa de Cal Kestis: incluye STAR WARS Jedi: Fallen Order y STAR WARS Jedi: Survivor.",
        "genre": "Acción / Aventura / Colección 2 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 501,
        "title": "Tony Hawk's Pro Skater 1 + 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "deportes",
        "pricePrimary": 6572,
        "priceSecondary": 4700,
        "pricePrimaryPS4": 6572,
        "priceSecondaryPS4": 4700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2395210/header.jpg",
        "description": "Los dos clásicos legendarios del skateboarding reconstruidos desde cero en HD con toda la banda sonora original.",
        "genre": "Deportes / Skate / Arcade",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 502,
        "title": "Warhammer 40,000: Space Marine 2",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 19398,
        "priceSecondary": 14000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
        "description": "Encarná a un Marine Espacial y masacrá hordas imparables de Tiránidos en campaña cooperativa y multijugador brutal.",
        "genre": "Acción / Disparos / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 503,
        "title": "ACE COMBAT 8: WINGS OF THEVE",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 57240,
        "priceSecondary": 41200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2288340/eafc0bd06e9872144cfe3ec344ee697c24532775/header_alt_assets_0.jpg",
        "description": "Dominá los cielos en la nueva entrega next-gen de la legendaria saga de combate aéreo Ace Combat.",
        "genre": "Acción / Combate Aéreo / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 504,
        "title": "Battlefield 2042",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 5300,
        "priceSecondary": 3100,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/header.jpg",
        "description": "Guerra total futurista con mapas masivos, clima dinámico y combates multijugador intensos.",
        "genre": "Acción / FPS / Multijugador Masivo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 505,
        "title": "Burnout Paradise Remastered",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 4346,
        "priceSecondary": 3100,
        "pricePrimaryPS4": 4346,
        "priceSecondaryPS4": 3100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238080/header.jpg",
        "description": "Recorré Paradise City sin límites en este clásico arcade de velocidad extrema y choques espectaculares.",
        "genre": "Carreras / Arcade / Destrucción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 506,
        "title": "Clive Barker's Hellraiser: Revival",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 33920,
        "priceSecondary": 24400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551980/d1e7111b93b6a8b3eb029908887648348c2c55e6/header.jpg",
        "description": "Sumergite en el perturbador universo de Clive Barker en una experiencia de terror de nueva generación para PS5.",
        "genre": "Survival Horror / Terror / PS5",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 507,
        "title": "Crimson Desert Enhanced",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 57240,
        "priceSecondary": 41200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3321460/236f3814be7a97d86831800691b6096d449222a8/header.jpg",
        "description": "Aventura épica de acción en mundo abierto ambientada en el continente de Pywel con combates cinematográficos.",
        "genre": "RPG de Acción / Mundo Abierto / Fantasía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 508,
        "title": "Crysis Remastered Trilogy",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 14734,
        "priceSecondary": 10600,
        "pricePrimaryPS4": 14734,
        "priceSecondaryPS4": 10600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1715130/0c28c46e93f734d31b035e13057472b51b377936/header.jpg",
        "description": "Las tres campañas completas de Crysis 1, 2 y 3 remasterizadas con todo el poder del nanotraje.",
        "genre": "Acción / FPS / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 509,
        "title": "Demon Slayer -Kimetsu no Yaiba- The Hinokami Chronicles",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1704/JzL1NLQvok7Pghe9W5PP2XNV.png",
        "description": "Convertite en la espada que destruye demonios reviviendo la historia de Tanjiro Kamado con combates espectaculares.",
        "genre": "Lucha / Anime / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1704/JzL1NLQvok7Pghe9W5PP2XNV.png",
                "id": "509__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/2115/yvl4t3kO54WQ2cn1E5X0Mh2U.png",
                "id": "509__deluxe"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 31600,
                "priceSecondary": 22800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/2105/17888caa136dd07ab9980c7b042a8f6e25271d92ef8a3f1c.png",
                "id": "509__ultimate"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 510,
        "title": "Demon Slayer -Kimetsu no Yaiba- The Hinokami Chronicles 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1707/5838807383baec8d94aaad989ca3f7c654e1efc2a1da66c2.png",
        "description": "La secuela oficial de Demon Slayer con los arcos del Distrito del Entretenimiento, la Aldea de los Herreros y el Entrenamiento Pilar.",
        "genre": "Lucha / Anime / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1707/5838807383baec8d94aaad989ca3f7c654e1efc2a1da66c2.png",
                "id": "510__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1708/d72be95d4323860178ab7ec934abafd9d7f4f4dc14916072.png",
                "id": "510__deluxe"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 37100,
                "priceSecondary": 26700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/2501/783985cb42a39091b768dd2f6a1234afc8378cb50ee2bb17.png",
                "id": "510__ultimate"
            }
        ],
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 511,
        "title": "Devil May Cry HD Collection & 4SE Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 17066,
        "priceSecondary": 12300,
        "pricePrimaryPS4": 17066,
        "priceSecondaryPS4": 12300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP0102/CUSA09407_00/EPWah8q3QqBhWFwFRs1sgHF42oZjNrtm.png",
        "description": "Incluye Devil May Cry 1, 2, 3 Special Edition y Devil May Cry 4 Special Edition en un solo paquete.",
        "genre": "Acción / Hack and Slash / Colección",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 512,
        "title": "FINAL FANTASY VII REMAKE",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 11872,
        "priceSecondaryPS4": 8500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
        "description": "Reviví la inolvidable aventura de Cloud Strife en Midgar con gráficos espectaculares y contenido Digital Deluxe.",
        "genre": "RPG de Acción / Historia / Fantasía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
                "id": "512__standard"
            },
            {
                "id": "512__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 11600,
                "priceSecondary": 6700,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307T0vPiiGfDpR_Ni5Un5FbQVxwIajUBC9pqjcdLh9pMc8bG6HiVSuqpR8SdJ-_6AiJMKhnX2j6QenTHzFrxWKIJ0X4Sdx.png"
            },
            {
                "id": "512__intergrade",
                "key": "intergrade",
                "name": "INTERGRADE (PS5)",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1515/0GxrqnoNV8rIHsGCE1hjAKSF.png"
            },
            {
                "id": "512__intergrade_deluxe",
                "key": "intergrade_deluxe",
                "name": "INTERGRADE Deluxe (PS5)",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1804/Cr3MBavGa1JoZnnfzZ8Urzej.png"
            }
        ]
    },
    {
        "id": 513,
        "title": "Gears of War: Reloaded",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 11872,
        "priceSecondary": 8500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2523720/2ba5d8203b18c38fb2d10b14e92a285a850f08ab/header.jpg",
        "description": "El legendario shooter en tercera persona llega remasterizado a PlayStation 5 con campaña cooperativa y multijugador.",
        "genre": "Acción / Disparos / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 514,
        "title": "God of War Sons of Sparta",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 25100,
        "priceSecondary": 14600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202602/0519/7260437aae9056d5bd34225e4fce98ca8bb0ef1cd8e6471f.png",
        "description": "Una nueva entrega ambientada en los orígenes espartanos del universo God of War para PlayStation 5.",
        "genre": "Acción / Aventura / Mitología Griega",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 516,
        "title": "Halo: Campaign Evolved",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29892,
        "priceSecondary": 21500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2806050/30d8542d35d7919b34e5f5dbe955d04c3f99e6da/header.jpg",
        "description": "La legendaria campaña del Jefe Maestro llega reconstruida para PlayStation 5 con modo cooperativo y gráficos next-gen.",
        "genre": "Acción / FPS / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1321/a0d52445fcb5d96d66a361b6759d1b8b959c4644cea70714.png",
                "id": "516__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 43672,
                "priceSecondary": 31400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/0420/f7dd2757e9378536fdae3001061c90c839a2e69d6b18224d.png",
                "id": "516__premium"
            }
        ],
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 517,
        "title": "KINGDOM HEARTS III",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 25546,
        "priceSecondary": 18400,
        "pricePrimaryPS4": 25546,
        "priceSecondaryPS4": 18400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2552450/header.jpg",
        "description": "Acompañá a Sora, Donald y Goofy por mundos de Disney y Pixar en la gran conclusión de la saga del Buscador de la Oscuridad.",
        "genre": "RPG de Acción / Aventura / Disney",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 518,
        "title": "L.A. Noire",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 5700,
        "priceSecondary": 3300,
        "pricePrimaryPS4": 5700,
        "priceSecondaryPS4": 3300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/110800/header.jpg",
        "description": "Investigá crímenes en Los Ángeles de los años 40 en este thriller policial de Rockstar Games.",
        "genre": "Aventura / Policial / Rockstar",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 519,
        "title": "MARVEL Tōkon: Fighting Souls",
        "platforms": [
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 39220,
        "priceSecondary": 28200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3787240/943fda32c11b3e3f451458ffa95a4adca1f316a4/header.jpg",
        "description": "Espectaculares combates por equipos con los héroes y villanos de Marvel desarrollados por Arc System Works para PS5.",
        "genre": "Lucha / Superhéroes / Anime",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 520,
        "title": "Mass Effect Legendary Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1328670/header.jpg",
        "description": "La trilogía completa del Comandante Shepard (Mass Effect 1, 2 y 3) remasterizada en 4K con más de 40 DLCs.",
        "genre": "RPG / Ciencia Ficción / Trilogía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 521,
        "title": "MotoGP 26",
        "platforms": [
            "PS5"
        ],
        "category": "carreras",
        "pricePrimary": 25100,
        "priceSecondary": 14600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3875050/b53a48a0eb23496725d62cd610096ce95a8491f1/header.jpg",
        "description": "La temporada oficial 2026 del Mundial de Motociclismo con físicas mejoradas y todos los equipos y circuitos.",
        "genre": "Carreras / Motos / Simulación",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 522,
        "title": "NARUTO TO BORUTO: SHINOBI STRIKER",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 7314,
        "priceSecondary": 5300,
        "pricePrimaryPS4": 7314,
        "priceSecondaryPS4": 5300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/633230/2a6041c742160157ba2c3d83ee10ddd2be63c3bd/header_alt_assets_3.jpg",
        "description": "Formá tu equipo ninja y competí en combates online 4 vs 4 con tu propio shinobi personalizado.",
        "genre": "Lucha / Anime / Multijugador 4v4",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 523,
        "title": "NINJA GAIDEN 2 Black",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3287520/header.jpg",
        "description": "El clásico de acción vertiginosa de Ryu Hayabusa reconstruido en Unreal Engine 5 para PlayStation 5.",
        "genre": "Acción / Hack and Slash / Unreal Engine 5",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 524,
        "title": "NINJA GAIDEN 4",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 35400,
        "priceSecondary": 20500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2627260/header.jpg",
        "description": "La esperada nueva entrega de la legendaria saga Ninja Gaiden con combates frenéticos de nueva generación.",
        "genre": "Acción / Hack and Slash / PS5",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 525,
        "title": "NINJA GAIDEN: Master Collection",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 20670,
        "priceSecondary": 14900,
        "pricePrimaryPS4": 20670,
        "priceSecondaryPS4": 14900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1580780/header.jpg",
        "description": "Disfrutá de tres títulos clásicos en un solo paquete: NINJA GAIDEN Sigma, Sigma 2 y 3: Razor's Edge.",
        "genre": "Acción / Hack and Slash / Trilogía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 526,
        "title": "Nioh 3",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 29300,
        "priceSecondary": 17000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0401/835b207c01d1b02c29229e73fba0da13b914148c8b8bd4ed.png",
        "description": "La tercera entrega de la aclamada saga de acción samurái de Team NINJA en exclusiva generación PS5.",
        "genre": "RPG de Acción / Souls-like / Samurái",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29300,
                "priceSecondary": 17000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0401/835b207c01d1b02c29229e73fba0da13b914148c8b8bd4ed.png",
                "id": "526__standard"
            },
            {
                "id": "526__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 54300,
                "priceSecondary": 31500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0402/f742d7b3a1c0306e927c807bf218e5d65a9f82c128a35bcf.png"
            }
        ]
    },
    {
        "id": 527,
        "title": "Palworld",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 23214,
        "priceSecondary": 16700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/3b8e3d031e8e660378eaf91fa5c0f6722c5ea8a8/header.jpg",
        "description": "Capturá, entrená y combatí junto a misteriosas criaturas llamadas Pals en un enorme mundo abierto de supervivencia.",
        "genre": "Supervivencia / Mundo Abierto / Criaturas",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 528,
        "title": "Persona 3 Reload",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 23214,
        "priceSecondary": 16700,
        "pricePrimaryPS4": 23214,
        "priceSecondaryPS4": 16700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
        "description": "El aclamado remake de Persona 3 con gráficos modernos, interfaz renovada y sistema de combate mejorado.",
        "genre": "JRPG / Historia / Turnos",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 23214,
                "priceSecondary": 16700,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
                "id": "528__standard"
            },
            {
                "id": "528__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 25500,
                "priceSecondary": 14800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2807/5c56b94067d4469d428d6d259adb6f800b1193b04a396dae.png"
            },
            {
                "id": "528__premium",
                "key": "premium",
                "name": "Digital Premium Edition",
                "pricePrimary": 32300,
                "priceSecondary": 18700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2601/333c9751b0c84a97d59eb6237a328c73df2a4066d43dded7.png"
            }
        ]
    },
    {
        "id": 529,
        "title": "SAROS",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 39220,
        "priceSecondary": 28200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/2318/78549217df5077bea107700e077d04be6a9a4b0dfbcd821a.png",
        "description": "El nuevo juego de acción y ciencia ficción de Housemarque (creadores de Returnal) exclusivo de PlayStation 5.",
        "genre": "Acción / Ciencia Ficción / PS5",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 530,
        "title": "Sekiro: Shadows Die Twice - Game of the Year Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": 30500,
        "priceSecondaryPS4": 17700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
        "description": "Ganador del Juego del Año de FromSoftware. Dominá la katana y el sigilo en el Japón Sengoku.",
        "genre": "Acción / Souls-like / GOTY",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 531,
        "title": "SILENT HILL 2 & SILENT HILL f Standard Dual Pack",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 34874,
        "priceSecondary": 25100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2947440/7e5d923ac622bd1775ebc9b5d4b5b0a24bf5ed40/header.jpg",
        "description": "Pack doble de terror psicológico para PS5 con Silent Hill 2 Remake y el nuevo Silent Hill f.",
        "genre": "Terror / Survival Horror / Pack 2 en 1",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 532,
        "title": "Split Fiction",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg",
        "description": "De los creadores de It Takes Two: una aventura cooperativa increíble que combina mundos de ciencia ficción y fantasía.",
        "genre": "Aventura / Cooperativo / Pantalla Dividida",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 533,
        "title": "Star Wars Outlaws",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 15600,
        "priceSecondary": 9000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
        "description": "El primer juego de Star Wars de mundo abierto. Explorá la galaxia como la forajida Kay Vess y su compañero Nix.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 15600,
                "priceSecondary": 9000,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
                "id": "533__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18300,
                "priceSecondary": 13200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202412/0516/7994700a427262e9cbecb1bfcd6fac64cf29d44299137ed3.png",
                "id": "533__deluxe"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 22200,
                "priceSecondary": 16000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1316/a7c5647d750776261c79dd73777ca461fb434d64c5ff5baa.png",
                "id": "533__gold"
            },
            {
                "id": "533__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 33200,
                "priceSecondary": 19300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1223/d11a049864364294cd1fba432f1f7723a2d2ed0a3256fcec.png"
            }
        ]
    },
    {
        "id": 534,
        "title": "Stellar Blade: Edición Completa",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 29900,
        "priceSecondary": 17300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3489700/header.jpg",
        "description": "Recuperá la Tierra junto a EVE en uno de los mejores juegos de acción de PS5, con todo el contenido adicional incluido.",
        "genre": "Acción / Aventura / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 535,
        "title": "The First Berserker: Khazan",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 37630,
        "priceSecondary": 27100,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2680010/header.jpg",
        "description": "Intenso RPG de acción hardcore con estética anime oscura y combates desafiantes contra jefes colosales.",
        "genre": "RPG de Acción / Souls-like / Fantasía Oscura",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 536,
        "title": "Tom Clancy's Ghost Recon Breakpoint",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 14310,
        "priceSecondary": 10300,
        "pricePrimaryPS4": 14310,
        "priceSecondaryPS4": 10300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2231380/3e05f31b9aa9fd29b9709f035e73761a908e9fbe/header.jpg",
        "description": "Shooter militar táctico en la isla de Auroa para jugar solo o en cooperativo online de hasta 4 jugadores.",
        "genre": "Acción / Táctico / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar",
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 14310,
                "priceSecondary": 10300,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2231380/3e05f31b9aa9fd29b9709f035e73761a908e9fbe/header.jpg",
                "id": "536__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 6100,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202109/0712/PBl8MRpxqYhzALKQe2sfOFp7.png",
                "id": "536__deluxe"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/img/rnd/202109/0713/w2VGFO3HIVX4YZ4DwQuQ416V.png",
                "id": "536__gold"
            }
        ]
    },
    {
        "id": 537,
        "title": "Wo Long: Fallen Dynasty",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 18020,
        "priceSecondary": 13000,
        "pricePrimaryPS4": 18020,
        "priceSecondaryPS4": 13000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448440/header.jpg",
        "description": "Fantasía oscura ambientada en los Tres Reinos de China con frenéticos combates de artes marciales.",
        "genre": "RPG de Acción / Artes Marciales / Souls-like",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 538,
        "title": "Wolfenstein II: The New Colossus",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8162,
        "priceSecondary": 5900,
        "pricePrimaryPS4": 8162,
        "priceSecondaryPS4": 5900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/612880/header.jpg",
        "description": "Volvé a encarnar a B.J. Blazkowicz para liderar la resistencia en una intensa campaña shooter llena de adrenalina.",
        "genre": "Acción / FPS / Historia",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 539,
        "title": "Call of Duty: Modern Warfare II",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 23000,
        "priceSecondary": 16600,
        "pricePrimaryPS4": 23000,
        "priceSecondaryPS4": 16600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595230/ce4d5e53b36cb9d3c4309d1df72bf8663bbbc7ef/header.jpg",
        "description": "La Fuerza Operativa 141 regresa en una campaña global llena de acción táctica, combate multijugador inmersivo y misiones cooperativas de Operaciones Especiales.",
        "genre": "Acción / Disparos en primera persona / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 125 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": false,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 540,
        "title": "Call of Duty: Modern Warfare",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 17500,
        "priceSecondary": 12600,
        "pricePrimaryPS4": 17500,
        "priceSecondaryPS4": 12600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2000950/header.jpg",
        "description": "El reinicio aclamado de Modern Warfare junto al Capitán Price. Campaña intensa y realista, multijugador clásico y modo cooperativo Operaciones Especiales.",
        "genre": "Acción / Disparos en primera persona / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 110 GB",
        "inStock": true,
        "availability": "disponible",
        "isFeatured": false,
        "outOfStockVisibility": "mostrar"
    },
    {
        "id": 541,
        "title": "Cuphead & The Delicious Last Course",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "familiar",
        "pricePrimary": 19100,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 19100,
        "priceSecondaryPS4": 9500,
        "isOffer": true,
        "oldPricePrimary": 25000,
        "discount": "-24%",
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/YtVQxeryHysv6WmGGAaIZnx5.png",
        "description": "Viví la experiencia completa de Cuphead junto a la expansión The Delicious Last Course (DLC). Acción clásica de plataformas con animación inspirada en los dibujos de los años 30, jefes memorables y modo cooperativo local.",
        "genre": "Acción / Plataformas / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 6 GB",
        "inStock": false,
        "availability": "sin_stock",
        "isFeatured": true,
        "outOfStockVisibility": "ocultar"
    },
    {
        "id": 542,
        "title": "Ghost of Tsushima DIRECTOR'S CUT",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 12900,
        "priceSecondary": 9300,
        "pricePrimaryPS4": 10100,
        "priceSecondaryPS4": 7300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/2322/c16gs6a7lbAYzPf7ZTikbH1c.png",
        "description": "Recorré la isla de Tsushima como Jin Sakai en la edición definitiva que incluye el juego completo, la expansión de la Isla de Iki y el modo cooperativo Leyendas.",
        "genre": "Acción / Aventura / Mundo Abierto / Samurái",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 543,
        "title": "HELLDIVERS™ 2 Super Citizen Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 42700,
        "priceSecondary": 30700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/2117/3fe5f0891356f4c9988336e68bb9d2b6d29bed389e57cab4.png",
        "description": "Unite a los Helldivers y luchá por la libertad en toda la galaxia en un frenético shooter cooperativo en tercera persona para PS5, con todo el contenido Super Citizen.",
        "genre": "Acción / Disparos / Cooperativo Online",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 544,
        "title": "Dead Island 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 6700,
        "priceSecondary": 4800,
        "pricePrimaryPS4": 6700,
        "priceSecondaryPS4": 4800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1012/V6WJkRhfNIQ3ePfAmrLSfGng.png",
        "description": "Un virus letal se propaga por Los Ángeles convirtiendo a sus habitantes en zombis. Sobreviví, mejorá tus armas y despedazá hordas con combates cuerpo a cuerpo brutales.",
        "genre": "Acción / Terror / Zombis / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 545,
        "title": "Dragon's Dogma 2",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202311/0203/37bd2f7293cecbc4045d33578d487127ccaa1840eb15eeb5.png",
        "description": "Emprendé tu gran aventura de fantasía en un vasto mundo abierto acompañado por tus peones controlados por IA en combates épicos contra monstruos colosales.",
        "genre": "RPG de Acción / Fantasía / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202311/0203/37bd2f7293cecbc4045d33578d487127ccaa1840eb15eeb5.png",
                "id": "545__standard"
            },
            {
                "key": "dark_arisen",
                "name": "Dark Arisen Edition",
                "pricePrimary": 39900,
                "priceSecondary": 23100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/1204/2f72b83944616f297926b77b592b7edd51e2e4954b7a3755.png",
                "id": "545__dark_arisen"
            }
        ]
    },
    {
        "id": 546,
        "title": "Onimusha: Way of the Sword",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 55200,
        "priceSecondary": 32000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1308/79a186e6a055909cfeb66264230ad3d76915587b0269cd0d.png",
        "description": "El esperado regreso de la legendaria saga samurái de Capcom ambientada en el Kioto del período Edo, con combates de espadas intensos en PS5.",
        "genre": "Acción / Espadas / Fantasía Oscura",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 55200,
                "priceSecondary": 32000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1308/79a186e6a055909cfeb66264230ad3d76915587b0269cd0d.png",
                "id": "546__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 62900,
                "priceSecondary": 36500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1506/e744ab1621033c0313ceaa214b54669115b5beb784d12330.png",
                "id": "546__deluxe"
            },
            {
                "key": "premium_deluxe",
                "name": "Premium Deluxe Edition",
                "pricePrimary": 71600,
                "priceSecondary": 41500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202608/0405/b5922ef518aa4ec1687304ad63a1eb6cc8a9c81b11059b70.png",
                "id": "546__premium_deluxe"
            }
        ]
    },
    {
        "id": 547,
        "title": "Returnal Digital Deluxe Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 13900,
        "priceSecondary": 10000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202011/3009/602G2eMHHKudXKkt4qohOMlk.png",
        "description": "Rompé el ciclo en un planeta alienígena cambiante en este premiado exclusivo de PlayStation 5 lleno de acción frenética y contenido Digital Deluxe.",
        "genre": "Acción / Roguelike / Ciencia Ficción",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 548,
        "title": "Prince of Persia: The Lost Crown",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 13200,
        "priceSecondary": 9500,
        "pricePrimaryPS4": 13200,
        "priceSecondaryPS4": 9500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0701/de64753172dca1b06fc9ec1cd4abaeaa7f12ff7ac98f5a19.png",
        "description": "Sumergite en una aventura de acción y plataformas en un mundo mitológico persa manipulando los límites del tiempo y el espacio.",
        "genre": "Aventura / Plataformas / Metroidvania",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13200,
                "priceSecondary": 9500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0701/de64753172dca1b06fc9ec1cd4abaeaa7f12ff7ac98f5a19.png",
                "id": "548__standard"
            },
            {
                "id": "548__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/0420/722bdd56a1f4f1b9acc640077ea38feeb70313635de728f9.png"
            }
        ]
    },
    {
        "id": 549,
        "title": "The Last of Us™ Complete",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 56000,
        "priceSecondary": 40300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/0118/0f05dcc2c1623e6c88a698ba91de0d214e928134b03e6b04.png",
        "description": "La experiencia definitiva de la saga en PlayStation 5: incluye The Last of Us Parte I y The Last of Us Parte II Remastered en un solo paquete.",
        "genre": "Aventura / Supervivencia / Colección Completa",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 550,
        "title": "Dead Rising Deluxe Remaster",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 21000,
        "priceSecondary": 12200,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0701/83c9162c472c03b32bdf5701e17108ec849b63a5d3ae6e40.png",
        "description": "El clásico de Frank West en el centro comercial Willamette regresa totalmente reconstruido con el motor RE Engine para PS5.",
        "genre": "Acción / Terror / Zombis",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 551,
        "title": "Hello Neighbor 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0613/249503ec6c4aa1d4c2fd6fbc5350fadaa32a13697c5bb2fc.png",
        "description": "Investigá los secretos ocultos de Raven Brooks en este juego de sigilo y misterio frente a vecinos controlados por una IA que aprende de vos.",
        "genre": "Sigilo / Terror Familiar / Misterio",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0613/249503ec6c4aa1d4c2fd6fbc5350fadaa32a13697c5bb2fc.png",
                "id": "551__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 15700,
                "priceSecondary": 11300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202203/2516/u1LWAkTazSXAgrEnBqNitYJX.png",
                "id": "551__deluxe"
            }
        ]
    },
    {
        "id": 552,
        "title": "Immortals Fenyx Rising™",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 8000,
        "priceSecondary": 5800,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 5800,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2221920/header.jpg",
        "description": "Encarná a Fenyx en una épica aventura de mundo abierto llena de dioses griegos, acertijos, poderes míticos y combates aéreos.",
        "genre": "Aventura / Mundo Abierto / Mitología Griega",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 5800,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2221920/header.jpg",
                "id": "552__standard"
            },
            {
                "id": "552__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202008/1915/lKKNJq4hSkwXmlQ5hGAT8GXl.png"
            }
        ]
    },
    {
        "id": 553,
        "title": "Nioh - The Complete Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 22600,
        "priceSecondary": 16300,
        "pricePrimaryPS4": 22600,
        "priceSecondaryPS4": 16300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/cdn/UP9000/CUSA07113_00/jWylxQVXjKEdCjHrpFRIq6mtF7CwnUh7.png",
        "description": "El desafiante RPG de acción samurái de Team NINJA junto con sus tres expansiones completas.",
        "genre": "RPG de Acción / Souls-like / Samurái",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 554,
        "title": "THE KING OF FIGHTERS XV Deluxe Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202108/0606/ppbtLTfUwT9XKhBMH4eKbmvH.png",
        "description": "El clásico de luchas por equipos 3 vs 3 regresa con gráficos renovados, combates vertiginosos y personajes extra de la Deluxe Edition.",
        "genre": "Lucha / Peleas / 3v3 Online",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 555,
        "title": "Monster Hunter Stories 3: Twisted Reflection",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 38500,
        "priceSecondary": 22300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1005/d3bddde70d5167a8df11eb231c2ec045f7b8dcb89559ad6c.png",
        "description": "Una nueva historia de Riders y Monsties en el universo Monster Hunter con combates tácticos por turnos para PlayStation 5.",
        "genre": "RPG / Aventura / Monstruos",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 38500,
                "priceSecondary": 22300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1005/d3bddde70d5167a8df11eb231c2ec045f7b8dcb89559ad6c.png",
                "id": "555__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 48900,
                "priceSecondary": 28400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1609/62c9579907144edad22ce0bfae8114a17602c43375bb0189.png",
                "id": "555__deluxe"
            }
        ]
    },
    {
        "id": 556,
        "title": "DRAGON QUEST III HD-2D Remake",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 29000,
        "priceSecondary": 20900,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/1508/2d8a60c46eb99acc83c22ebd4024acec0beee526c5acb0cf.png",
        "description": "El legendario inicio de la trilogía de Erdrick reinventado con el deslumbrante estilo visual HD-2D para PS5.",
        "genre": "JRPG / Clásico Remasterizado / Fantasía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 557,
        "title": "DRAGON QUEST VII Reimagined",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 37100,
        "priceSecondary": 26700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2811/b2e2d208028f8ab569e95d58f3903a9e7147ea8708b6d9c3.png",
        "description": "Una épica reinvención de Dragon Quest VII para PlayStation 5 llena de islas misteriosas, viajes en el tiempo y batallas clásicas.",
        "genre": "JRPG / Aventura / Fantasía",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 558,
        "title": "Like a Dragon: Infinite Wealth",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 15600,
        "priceSecondary": 9000,
        "pricePrimaryPS4": 22200,
        "priceSecondaryPS4": 16000,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png",
        "description": "Ichiban Kasuga y Kazuma Kiryu se unen en una inolvidable aventura RPG desde Japón hasta Hawái con todo el contenido Ultimate.",
        "genre": "RPG / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "558__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 15600,
                "priceSecondary": 9000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png"
            },
            {
                "id": "558__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 22200,
                "priceSecondary": 16000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/0521/b6a1c3a05915412cc9f41d8c46aebdcd496e70a2b8a4f928.png"
            }
        ]
    },
    {
        "id": 559,
        "title": "Like a Dragon: Pirate Yakuza in Hawaii",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 13900,
        "priceSecondary": 8100,
        "pricePrimaryPS4": 18900,
        "priceSecondaryPS4": 13600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png",
        "description": "Ponte en la piel de Goro Majima como capitán pirata en Hawái con combates explosivos en tierra y batallas navales.",
        "genre": "Acción / Aventura / Piratas",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "559__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png"
            },
            {
                "id": "559__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18900,
                "priceSecondary": 13600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/2002/1bd8838ee5dbd6e83af7427dd3dea692b4ca5561d9469b79.png"
            }
        ]
    },
    {
        "id": 560,
        "title": "The Last Guardian",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 11000,
        "priceSecondary": 7900,
        "pricePrimaryPS4": 11000,
        "priceSecondaryPS4": 7900,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/2318/3jnbbEumNaIlpdlyrq7pQUXe.png",
        "description": "Viví el inolvidable vínculo entre un joven y la colosal criatura Trico en una aventura mágica llena de misterio y emoción.",
        "genre": "Aventura / Historia / Emotivo",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": false,
        "availability": "sin_stock",
        "outOfStockVisibility": "ocultar",
        "isFeatured": false
    },
    {
        "id": 561,
        "title": "RESIDENT EVIL 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0204/uDFoGvnMTTCLVmTwjj0njGWC.png",
        "description": "El aclamado remake de Resident Evil 2. Sobreviví al brote zombi en Raccoon City junto a Leon S. Kennedy y Claire Redfield.",
        "genre": "Survival Horror / Terror / Zombis",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 562,
        "title": "RESIDENT EVIL 3",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 9800,
        "priceSecondary": 5700,
        "pricePrimaryPS4": 9800,
        "priceSecondaryPS4": 5700,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0206/WmriZBRlSeXWEEDLJOWW7MdW.png",
        "description": "Escapá de una Raccoon City en llamas como Jill Valentine mientras sos perseguido sin descanso por la implacable arma biológica Némesis.",
        "genre": "Survival Horror / Acción / Zombis",
        "languages": "Español, Inglés",
        "size": "Aprox. 50 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 564,
        "title": "Black Myth: Wukong",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 42200,
        "priceSecondary": 24500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2117/bd406f42e9352fdb398efcf21a4ffe575b2306ac40089d21.png",
        "description": "RPG de acción inspirado en la mitología china y Viaje al Oeste. Enfrentá jefes colosales con combate fluido y gráficos de nueva generación en PS5.",
        "genre": "Acción / RPG / Mitología",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "564__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 42200,
                "priceSecondary": 24500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2117/bd406f42e9352fdb398efcf21a4ffe575b2306ac40089d21.png"
            },
            {
                "id": "564__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 48400,
                "priceSecondary": 28100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2122/ac63f546eed35848f4a155a9fa9ee64f0bcd7b2a175dbd78.png"
            }
        ]
    },
    {
        "id": 565,
        "title": "Baldur's Gate 3",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 45400,
        "priceSecondary": 26300,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/ba706e54d68d10a0eb6ab7c36cdad9178c58b7fb7bb03d28.png",
        "description": "Ganador del Juego del Año. Reunite con tu grupo y volvé a los Reinos Olvidados en una historia épica de decisiones, magia y combate táctico.",
        "genre": "RPG / Aventura / Estrategia",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 566,
        "title": "Ghost of Yōtei™ Complete Edition",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 49000,
        "priceSecondary": 28400,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202607/2723/890df32c227f619c5bd80e9f34ba2be53d0fea4b1615adee.png",
        "description": "La esperada secuela espiritual de Ghost of Tsushima ambientada en las tierras salvajes alrededor del Monte Yōtei en PS5.",
        "genre": "Acción / Aventura / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 567,
        "title": "ELDEN RING NIGHTREIGN",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2901/9ff4b9fde2b7dce20fa282961454b7a81695d598eb5c7404.png",
        "description": "Aventura independiente en el universo de Elden Ring diseñada para sobrevivir en solitario o en cooperativo enfrentando terrores nocturnos.",
        "genre": "Acción / RPG / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "567__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2901/9ff4b9fde2b7dce20fa282961454b7a81695d598eb5c7404.png"
            },
            {
                "id": "567__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 41600,
                "priceSecondary": 24100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2921/8e28bd3de2aa24394a07a9f7e0b61a86fd33e37e6461528f.png"
            }
        ]
    },
    {
        "id": 568,
        "title": "Call of Duty: Black Ops 6",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 28700,
        "priceSecondary": 16600,
        "pricePrimaryPS4": 28700,
        "priceSecondaryPS4": 16600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2921/4b45cf4b319a65e05f6e4f87a22c7b91d2e7e8aeb247b61f.png",
        "description": "Thriller de espionaje de los años 90 con campaña cinematográfica, multijugador con omnimovimiento y el clásico modo Zombis por rondas.",
        "genre": "Disparos / Acción / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 569,
        "title": "Call of Duty: Black Ops 7",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 35400,
        "priceSecondary": 20500,
        "pricePrimaryPS4": 35400,
        "priceSecondaryPS4": 20500,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2119/8c163e488e9e46b842889e773a8d6807b52f9d0e00b05652.png",
        "description": "La nueva entrega de la saga Black Ops con campaña cooperativa, multijugador competitivo renovado y Zombis para PS4 y PS5.",
        "genre": "Disparos / Acción / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 570,
        "title": "METAL GEAR SOLID Δ: SNAKE EATER",
        "platforms": [
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0513/d35b305652ee922a72b4020bd5d6ef36675cf526dd4945d1.png",
        "description": "Remake fiel en Unreal Engine 5 del legendario Metal Gear Solid 3. Viví el origen de Big Boss con gráficos hiperrealistas y jugabilidad modernizada.",
        "genre": "Sigilo / Acción / Aventura",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 571,
        "title": "Minecraft",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202407/0401/670c294ded3baf4fa11068db2ec6758c63f7daeb266a35a1.png",
        "description": "Explorá mundos infinitos y construí todo lo que imagines, desde casas simples hasta castillos épicos, solo o con amigos online.",
        "genre": "Sandbox / Aventura / Creativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 572,
        "title": "Hollow Knight: Silksong",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": 16500,
        "priceSecondaryPS4": 9600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2503/a560ebf6368c109fb1d883bb2231f5ca2597e9aec435d742.png",
        "description": "Encarná a Hornet y ascendé por un vasto reino embrujado repleto de combates acrobáticos, secretos y jefes memorables.",
        "genre": "Metroidvania / Acción / Plataformas",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 573,
        "title": "Starfield",
        "platforms": [
            "PS5"
        ],
        "category": "rpg",
        "pricePrimary": 25900,
        "priceSecondary": 15000,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202602/2416/936885b92da764db51a40d174c4d36453f7a2581aa495ffd.png",
        "description": "Explorá más de mil planetas en el vasto RPG espacial de Bethesda. Creá tu personaje, construí tu nave y forjá tu destino entre las estrellas.",
        "genre": "RPG / Ciencia Ficción / Mundo Abierto",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 574,
        "title": "ARMORED CORE™ VI FIRES OF RUBICON™",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 30500,
        "priceSecondary": 17700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/f9336cf87ddc9d5996606fd2e7f5e4e6a6bbc5131845d665.png",
        "description": "Armá y personalizá tu mecha en trepidantes batallas tridimensionales creadas por FromSoftware.",
        "genre": "Acción / Mechas / Combate",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "574__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/f9336cf87ddc9d5996606fd2e7f5e4e6a6bbc5131845d665.png"
            },
            {
                "id": "574__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/028dc00001bdd99d6ca4357abf66a476a121e86bf7d80d88.png"
            }
        ]
    },
    {
        "id": 575,
        "title": "ARK: Survival Ascended",
        "platforms": [
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 13200,
        "priceSecondary": 7700,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/3119/62c379ea2d70eeffdaa610992087f7162ceb5d036a49aa9a.png",
        "description": "ARK reimaginado desde cero en Unreal Engine 5. Domá dinosaurios, construí tu base y sobreviví en una isla prehistórica espectacular.",
        "genre": "Supervivencia / Mundo Abierto / Dinosaurios",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 576,
        "title": "SILENT HILL: Townfall",
        "platforms": [
            "PS5"
        ],
        "category": "terror",
        "pricePrimary": 35400,
        "priceSecondary": 20500,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1407/420dcf45979ace1b7c97122a2dc0eb479428590ecab89c2b.png",
        "description": "Una nueva historia escalofriante dentro del universo Silent Hill cargada de suspenso psicológico y atmósfera opresiva en PS5.",
        "genre": "Terror Psicológico / Misterio",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 577,
        "title": "Mortal Kombat: Elder God Bundle",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 25100,
        "priceSecondary": 14600,
        "pricePrimaryPS4": 25100,
        "priceSecondaryPS4": 14600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2318/12e5e1f3bdbeb4f489ca18a20a99d03ac4973a8b81261c98.png",
        "description": "Paquete definitivo de Mortal Kombat cargado de luchadores icónicos, Fatalities brutales y contenido extra para horas de combate.",
        "genre": "Lucha / Acción / Multijugador",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 578,
        "title": "Mafia: Definitive Edition",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 8000,
        "priceSecondary": 4600,
        "pricePrimaryPS4": 8000,
        "priceSecondaryPS4": 4600,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202006/1023/35jaBRLW6kV4wfF3bi0nxRIH.png",
        "description": "Remake completo del clásico de la mafia de los años 30 en Lost Heaven. Historia cinematográfica, tiroteos y conducción de época.",
        "genre": "Acción / Mundo Abierto / Historia",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 579,
        "title": "SONIC X SHADOW GENERATIONS",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 14300,
        "priceSecondary": 8300,
        "pricePrimaryPS4": 14300,
        "priceSecondaryPS4": 8300,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2308/1efd5c197776d8dd5d5c79261559cd5947b0d52fc23e1174.png",
        "description": "Dos aventuras en un solo juego: la nueva campaña independiente de Shadow y la remasterización completa de Sonic Generations.",
        "genre": "Plataformas / Acción / Velocidad",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 580,
        "title": "SONIC SUPERSTARS",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 19200,
        "priceSecondary": 11100,
        "pricePrimaryPS4": 19200,
        "priceSecondaryPS4": 11100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2416/9fb7d209dbb62357ddd5c305f6019a97238fc1bd1b540560.png",
        "description": "Aventura clásica de Sonic en 2D con gráficos modernos, poderes Esmeralda y modo cooperativo local para hasta 4 jugadores.",
        "genre": "Plataformas / Familiar / Cooperativo",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 581,
        "title": "Sniper Elite 5",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "accion",
        "pricePrimary": 16500,
        "priceSecondary": 9600,
        "pricePrimaryPS4": null,
        "priceSecondaryPS4": null,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2116/59jHCjMBRhuRhPUKUUy2gkNd.png",
        "description": "Infiltrate en la Francia de 1944 con balística avanzada, cámara de rayos X y misiones tácticas en solitario o cooperativo.",
        "genre": "Acción / Sigilo / Francotirador",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false,
        "hasEditions": true,
        "editionsList": [
            {
                "id": "581__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2116/59jHCjMBRhuRhPUKUUy2gkNd.png"
            },
            {
                "id": "581__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 28200,
                "priceSecondary": 16400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2710/956739611c65cb2e57aa6a87b0cea02b9293f5018a2f67f8.png"
            }
        ]
    },
    {
        "id": 582,
        "title": "Subnautica",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "aventura",
        "pricePrimary": 9300,
        "priceSecondary": 5400,
        "pricePrimaryPS4": 9300,
        "priceSecondaryPS4": 5400,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/rnd/202009/3006/C76j3lYg8BNBWJRSYtI2ONbo.png",
        "description": "Sumergite en las profundidades de un planeta oceánico alienígena. Explorá arrecifes, construí submarinos y descubrí sus misterios.",
        "genre": "Supervivencia / Exploración Submarina",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    },
    {
        "id": 583,
        "title": "Injustice™ 2",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "category": "lucha",
        "pricePrimary": 7000,
        "priceSecondary": 4100,
        "pricePrimaryPS4": 7000,
        "priceSecondaryPS4": 4100,
        "isOffer": false,
        "oldPricePrimary": null,
        "discount": null,
        "image": "https://image.api.playstation.com/vulcan/img/cfn/11307E5KevhsRf1A5fO5J5E6EyFwwYnr6PfrU-17MkMzM7lQz-m0j3Ozngwgx2dRUSpQNOHegfxi7c8dz9nl2DtRdkwDstMw.png",
        "description": "Armá y mejorá a tus héroes y villanos favoritos de DC en espectaculares combates con historia cinematográfica de NetherRealm.",
        "genre": "Lucha / Superhéroes / Acción",
        "languages": "Español, Inglés",
        "size": "Aprox. 60 GB",
        "inStock": true,
        "availability": "disponible",
        "outOfStockVisibility": "mostrar",
        "isFeatured": false
    }
];

// Lista de juegos retirados del catálogo (Español Latino, baja demanda y ediciones duplicadas)
const RETIRED_CATALOG_TITLES = [
    "Suicide Squad: Kill the Justice League - Digital Deluxe Edition ESPAÑOL LATINO",
    "Assassin's Creed Valhalla Deluxe ESPAÑOL LATINO",
    "Assassin's Creed Valhalla Ragnarök Edition ESPAÑOL LATINO",
    "Injustice™️ 2 - Legendary Edition ESPAÑOL LATINO",
    "Injustice™ 2 - Legendary Edition ESPAÑOL LATINO",
    "God Of War 2018 ESPAÑOL LATINO",
    "The Last Of Us™ Remastered ESPAÑOL LATINO",
    "The Evil Within 2 ESPAÑOL LATINO",
    "Everybody's Golf",
    "MLB® The Show™ 26",
    "Rugby 22",
    "Rugby 25",
    "Matchpoint - Tennis Championships | Legends Edition",
    "Tennis World Tour 2 Ace Edition",
    "TIEBREAK+ Ace Edition",
    "TopSpin 2K25 Edición Deluxe",
    "F1® Manager 2024 Edición Deluxe",
    "Dakar 18",
    "Dakar Desert Rally",
    "MXGP 2020 - The Official Motocross Videogame",
    "MotoGP™23",
    "WRC 8 FIA World Rally Championship",
    "WRC 10 - Deluxe Edition",
    "WRC Generations – The FIA WRC Official Game",
    "DIRT 5 Year One Edition",
    "GRID Legends Deluxe Edition",
    "Taxi Life: A City Driving Simulator",
    "Truck Driver",
    "Truck Driver - Gold Edition",
    "SnowRunner",
    "Wreckfest",
    "Riders Republic™",
    "ASTRO BOT Rescue Mission VR",
    "Hunting Simulator 2",
    "Bratz™: Flaunt Your Fashion",
    "Bluey: El Videojuego",
    "Paw Patrol: On a Roll!",
    "Moving Out",
    "Moving Out 2",
    "The LEGO® Movie Videogame",
    "LEGO® NINJAGO® La Película: Video Game",
    "LEGO® The Incredibles",
    "LEGO® Star Wars™: The Force Awakens Deluxe Edition",
    "PAC-MAN WORLD 2 Re-PAC",
    "Knack™",
    "Unravel Yarny Bundle",
    "Berserk and the Band of the Hawk",
    "Blair Witch",
    "Bendy and the Ink Machine",
    "Bendy and the Dark Revival",
    "Cult of the Lamb",
    "Darksiders III Blades & Whip Edition",
    "DEAD RISING 2",
    "Dead Rising 2 Off The Record",
    "Dead Rising 4: Frank's Big Package",
    "DEATHLOOP",
    "Deus Ex: Mankind Divided - Edición digital de lujo",
    "Dragon Age™: Inquisition Deluxe Edition",
    "ENDER LILIES: Quietus of the Knights",
    "Evil West",
    "FATAL FRAME: Maiden of Black Water",
    "FATAL FRAME: Mask of the Lunar Eclipse",
    "FATAL FRAME II: Crimson Butterfly REMAKE",
    "FOR HONOR™ STANDARD EDITION",
    "Gotham Knights: Deluxe",
    "Green Hell",
    "Inscryption",
    "Jak and Daxter Bundle",
    "Legacy of Kain™ Soul Reaver 1&2 Remastered",
    "Like a Dragon: Ishin!",
    "Like a Dragon Gaiden: The Man Who Erased His Name Deluxe Edition",
    "Lost Judgment Digital Deluxe Edition",
    "Mass Effect™: Andromeda – Deluxe Recruit Edition",
    "Mega Man 11",
    "Mega Man X Legacy Collection",
    "No More Room in Hell 2",
    "OCTOPATH TRAVELER II",
    "OKAMI HD",
    "ONE PIECE World Seeker",
    "ONE PUNCH MAN: A HERO NOBODY KNOWS",
    "Prey: Digital Deluxe Edition",
    "Saints Row IV Re-Elected",
    "Saints Row: The Third Remastered",
    "Scott Pilgrim vs. The World™: The Game – Complete Edition",
    "SOULCALIBUR VI Deluxe Edition",
    "South Park: The Video Game Collection",
    "South Park™: The Fractured but Whole™ Gold Edition",
    "Street Fighter 30th Anniversary Collection",
    "Street Fighter V",
    "Tails of Iron & Tails of Iron 2 - Standard Bundle",
    "Teenage Mutant Ninja Turtles: The Cowabunga Collection",
    "The Texas Chain Saw Massacre",
    "Visage",
    "Zombie Army 4: Dead War",
    "Amnesia: Collection",
    "Mount & Blade II: Bannerlord",
    "Life is Strange 2 - Temporada completa",
    "Yakuza Kiwami 3 & Dark Ties",
    "Yakuza: Like a Dragon",
    "Yakuza: Like a Dragon Legendary Hero Edition",
    "Grand Theft Auto V: Premium Edition",
    "Borderlands 3 Next Level Bundle",
    "Borderlands: The Handsome Collection",
    "Just Cause 3",
    "Just Cause 4: Reloaded",
    "MONSTER HUNTER: WORLD™",
    "Monster Hunter Rise",
    "World War Z",
    "World War Z: Aftermath",
    "Hi-Fi RUSH",
    "JoJo's Bizarre Adventure: All-Star Battle R",
    "Marvel vs. Capcom: Infinite - Standard Edition",
    "Captain Tsubasa: Rise of New Champions",
    "MY HERO ACADEMIA: All’s Justice",
    "ONE PIECE: PIRATE WARRIORS 4",
    "Watch Dogs",
    "WATCH_DOGS™ COMPLETE EDITION",
    "Watch Dogs 1 + Watch Dogs 2 Standard Editions",
    "TEKKEN 8 Advanced Edition",
    "UFC 6",
    "Fallout 4: Game of the Year Edition",
    "Need for Speed™ Unbound Palace Edition",
    "Battlefield™ 1 Revolution",
    "Overcooked! 2 - Gourmet Edition",
    "Crash Bandicoot™ - Quadrilogy Bundle",
    "Devil May Cry 5 Deluxe + Vergil",
    "Batman™: Arkham Knight",
    "Mafia II: Definitive Edition",
    "Mafia: Edición Definitiva",
    "Jurassic World Evolution Deluxe Edition",
    "Jurassic World Evolution 2: Dominion Bundle",
    "Blasphemous",
    "Diablo III: Eternal Collection",
    "FAR CRY 4 + FAR CRY PRIMAL BUNDLE",
    "Dishonored® Definitive Edition",
    "Dishonored 2",
    "God of war",
    "Manhunt",
    "Max Payne®",
    "Sniper Elite 4",
    "Resident Evil",
    "Resident Evil 4 (2005)",
    "RESIDENT EVIL 5",
    "Resident Evil Code: Veronica X",
    "RESIDENT EVIL REVELATIONS",
    "Resident Evil Revelations 2 Deluxe Edition",
    "SONIC SUPERSTARS - Edición digital Deluxe en colaboración con LEGO®",
    "SONIC X SHADOW GENERATIONS Digital Deluxe Edition",
    "Castle Crashers Remastered",
    "Spyro™ Reignited Trilogy",
    "Alien: Isolation - THE COLLECTION",
    "The Walking Dead: The Telltale Definitive Series"
];

// Mapa maestro de portadas oficiales verificadas y nombres corregidos
const MASTER_COVER_OVERRIDES = {
    "ea sports fc 27": "fc 27sta.avif",
    "ea sports fc 26": "fc 26.jpg",
    "call of duty modern warfare iii": "cod m3 3.jpg",
    "marvel s spider man 2": "spiderman2.jpg",
    "grand theft auto v": "gta 5.jpg",
    "god of war ragnarok": "gow-ragnarok.jpg",
    "dragon ball sparking zero": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2216/cbb03393f0ab1149f2b89a8194ce19e596a24fa5bec6526a.png",
    "mortal kombat 1": "mk1.jpg",
    "the last of us parte i remake": "tlou-part1.jpg",
    "elden ring shadow of the erdtree edition": "https://image.api.playstation.com/vulcan/ap/rnd/202402/0817/d5e8b643b2699b03423d721de1f7359b3203c9dbe7e9795e.png",
    "resident evil 4 remake": "re4-remake.jpg",
    "hogwarts legacy": "hogwarts-legacy.jpg",
    "red dead redemption 2": "red dead 3.jpg",
    "marvel s spider man game of the year edition": "spidermanps4.webp",
    "it takes two": "it takes two.jpg",
    "resident evil raccoon city edition": "resident evilkl.webp",
    "uncharted 4 a thief s end": "uncharted4.jpg",
    "plants vs zombies garden warfare": "plantas vs zombiesgw.avif",
    "batman arkham collection": "batman collectiobn.jpg",
    "a way out": "a way out.jpg",
    "mortal kombat xl": "mkxl.webp",
    "assetto corsa competizione": "asseto corzacpm.jpg",
    "metro saga bundle": "Paquetesagame.jpg",
    "dragon ball xenoverse 2 deluxe edition": "dragon ballxeno2de.avif",
    "battlefield 6": "battle6.avif",
    "grand theft auto the trilogy definitive edition": "gtatrilo.jpg",
    "fallout 4": "fallaout 4.jpg",
    "resident evil 9": "resievil9.webp",
    "ufc 4 deluxe edition": "ufc 4 delu.avif",
    "assassin s creed valhalla": "assasimvalha.jpg",
    "the witcher 3 wild hunt remastered": "thewitcher3remas.png",
    "battlefield 1": "bttle1.webp",
    "call of duty wwii": "codww2.jpg",
    "call of duty black ops 3 con zombis": "codblack3.jpg",
    "ufc 6": "https://gtygbsxaeqeaqdliduno.supabase.co/storage/v1/object/public/game-covers/covers/1792008720547_xbg1sb.webp",
    "street fighter 6": "streetfig6.webp",
    "arc raiders": "arc-raiders.jpg",
    "borderlands 4": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/7c5546b3439d6f2a871b6d1e957b1718fe629bb5b064b8da.png",
    "clair obscur expedition 33": "expedition-33.jpg",
    "lego batman el legado del caballero de la noche": "https://image.api.playstation.com/vulcan/ap/rnd/202508/1316/3302f35b66691aa405aee31624c0c95fe73081be8e0c75bb.png",
    "uncharted the nathan drake collection": "uncharted-collection.jpg",
    "need for speed unbound": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2212/wN4mS0adbyqFvKLTTgdBor67.png",
    "forza horizon 5 edicion deluxe": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
    "mafia trilogy": "mafia-trilogy.jpg",
    "mafia edicion definitiva": "mafia-definitive.jpg",
    "god of war edicion digital deluxe": "god-of-war-deluxe.jpg",
    "naruto shippuden ultimate ninja storm trilogy": "naruto-storm-trilogy.jpg",
    "motogp 25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3077390/header.jpg",
    "little nightmares ii": "little-nightmares-2.jpg",
    "call of duty modern warfare 4": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1419/39e532d5d5a31d9113c7fa8f3e4c332af9428613efe01037.png",
    "dirt rally 2 0": "dirt-rally-2.jpg",
    "until dawn version 2015 ps4": "until-dawn-2015.jpg",
    "until dawn": "until-dawn-2015.jpg",
    "watch dogs": "watch-dogs.jpg",
    "uncharted coleccion legado de ladrones": "uncharted-legado-ladrones.jpg",
    "infamous second son": "infamous-second-son.jpg",
    "detroit become human": "detroit-become-human.jpg",
    "horizon forbidden west": "horizon-forbidden-west.jpg",
    "cyberpunk 2077": "cyberpunk-2077.jpg",
    "wwe 2k26": "wwe-2k26.jpg",
    "no man s sky": "no-mans-sky.jpg",
    "need for speed heat": "https://image.api.playstation.com/vulcan/ap/rnd/202210/3121/Xz6kd2CORZxe8JnfNJwvA35A.png",
    "resident evil 6": "re6.jpg",
    "naruto shippuden ultimate ninja storm 4": "naruto-storm-4.jpg",
    "star wars battlefront 2": "sw-battlefront-2.jpg",
    "lego dc super villains": "lego-dc-super-villains.jpg",
    "jurassic world evolution 2": "jurassic-world-evolution-2.jpg",
    "lote de red dead redemption": "lote-red-dead-redemption.jpg",
    "the last of us parte 2": "tlou-part2.jpg",
    "outlast trinity": "outlast-trinity.jpg",
    "back 4 blood edicion ultimate": "back-4-blood-ultimate.jpg",
    "days gone": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1259420/header.jpg",
    "bloodborne": "bloodborne.jpg",
    "mortal kombat 11 ultimate": "mk11-ultimate.jpg",
    "lote mortal kombat 11 ultimate injustice 2 legendary edition": "mk11-injustice2-bundle.jpg",
    "resident evil remake trilogy": "re-remake-trilogy.jpg",
    "dead by daylight edicion jason": "dead-by-daylight.jpg",
    "dead by daylight": "dead-by-daylight.jpg",
    "silent hill 2": "https://image.api.playstation.com/vulcan/ap/rnd/202210/2000/IgwsFz9BiBrFvyV7pIWpoVgd.png",
    "mortal kombat 1 definitive edition": "mk1-definitive.jpg",
    "formula 1 25 pack 2026": "formula-1-pack-2026.jpg",
    "amnesia collection": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/57300/header.jpg",
    "atomic heart gold edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/668580/header.jpg",
    "bendy and the dark revival": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1063660/header.jpg",
    "bendy and the ink machine": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/622650/header.jpg",
    "berserk and the band of the hawk": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/502280/header.jpg",
    "blair witch": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1092660/header.jpg",
    "blasphemous blasphemous 2 bundle": "https://image.api.playstation.com/vulcan/ap/rnd/202310/0410/40296da4ea5d7340884d420841f3715c66f61cebe0b77947.png",
    "blasphemous": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/774361/header.jpg",
    "bleach rebirth of souls": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1689620/header.jpg",
    "borderlands 3 next level bundle": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/397540/header.jpg",
    "borderlands 3 ultimate edition": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
    "borderlands legendary collection": "https://image.api.playstation.com/vulcan/img/cfn/11307_kAlBbq5qZ1xM8kYXACaoHOktbd0SJqFG9e3eetL-4sOU2n1Taw_MIQMsV2qEGK3yOXyqANMp4MCHH0_pJJjo85ExFP.png",
    "borderlands the handsome collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/261640/header.jpg",
    "cronos the new dawn": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2101960/header.jpg",
    "cult of the lamb": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1313140/header.jpg",
    "darksiders iii blades whip edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/606280/header.jpg",
    "dead rising 2": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/45740/header.jpg",
    "dead rising 2 off the record": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/45770/header.jpg",
    "dead space digital deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
    "death stranding director s cut digital deluxe edition": "https://image.api.playstation.com/vulcan/img/rnd/202010/2715/ccTNECyr1IGEMh28b63gZzOv.png",
    "demon s souls digital deluxe edition": "https://image.api.playstation.com/vulcan/img/rnd/202011/1717/GemRaOZaCMhGxQ9dRhnQQyT5.png",
    "dragon age inquisition deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222690/header.jpg",
    "evil west": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1065310/header.jpg",
    "for honor standard edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/304390/header.jpg",
    "gotham knights deluxe": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1496790/header.jpg",
    "jurassic world evolution 2 dominion bundle": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1244460/header.jpg",
    "jurassic world evolution 3": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2958130/df39f8c59232633e8e01ab63313b095402bdd0d5/header.jpg",
    "jurassic world evolution deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/648350/header.jpg",
    "legacy of kain soul reaver 1 2 remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2521380/header.jpg",
    "lego batman 3 mas alla de gotham edicion deluxe": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/313690/header.jpg",
    "lego marvel super heroes 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/647830/header.jpg",
    "lego marvel super heroes": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/249130/header.jpg",
    "lies of p overture bundle": "https://image.api.playstation.com/vulcan/ap/rnd/202505/2608/ebb28e14f8f0278f4237c7296eb8d80753fa110f7a65e47b.png",
    "little nightmares enhanced edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/424840/header.jpg",
    "little nightmares iii": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1392860/header.jpg",
    "marvel vs capcom infinite deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/493840/header.jpg",
    "marvel vs capcom infinite standard edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/493840/header.jpg",
    "metro exodus gold edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/412020/header.jpg",
    "middle earth shadow of mordor game of the year edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/241930/header.jpg",
    "middle earth shadow of war definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/356190/header.jpg",
    "monster hunter wilds": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
    "monster hunter world iceborne master edition": "https://image.api.playstation.com/vulcan/img/cfn/11307OzACFkERRwQN_F4rHMr368XWJfTAt3nnF0ytjpWyat0HCsrwZhS9VlDvAYSKfYEPxF3jPpR1w647n8lb-Zgou0SjGKW.png",
    "monster hunter world": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
    "no more room in hell 2": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292000/header.jpg",
    "persona 5 royal": "https://image.api.playstation.com/vulcan/ap/rnd/202209/0202/OjPcc6QP2W8kImOhWSnzojn3.png",
    "persona 5 royal ultimate edition": "https://image.api.playstation.com/vulcan/ap/rnd/202209/0202/OjPcc6QP2W8kImOhWSnzojn3.png",
    "plants vs zombies battle for neighborville": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1262240/header.jpg",
    "prey digital deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/480490/header.jpg",
    "reanimal": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2129530/header.jpg",
    "resonance a plague tale legacy": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2713000/fd497979801c646561040243e1aa64a73d11f13a/header.jpg",
    "rise of the tomb raider 20 aniversario": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/391220/header.jpg",
    "robocop rogue city alex murphy edition": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png",
    "saints row the third remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/978300/header.jpg",
    "shadow of the tomb raider definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/750920/header.jpg",
    "south park the video game collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/213670/header.jpg",
    "south park the fractured but whole gold edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/488790/header.jpg",
    "teenage mutant ninja turtles the cowabunga collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659600/header.jpg",
    "the evil within subtitulado": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/268050/header.jpg",
    "the evil within": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/268050/header.jpg",
    "ultimate marvel vs capcom 3": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/357190/header.jpg",
    "visage": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/594330/header.jpg",
    "world war z": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/699130/header.jpg",
    "world war z aftermath deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/699130/b35277055fbb7e07c26c5e31e4398684c6461d53/header.jpg",
    "world war z aftermath": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2243210/header.jpg",
    "zombie army 4 dead war": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/694280/header.jpg",
    "astro bot rescue mission vr": "https://image.api.playstation.com/vulcan/img/rnd/202010/2716/XctlNDbp9eKmFiIR6JBuhKh4.png",
    "avatar frontiers of pandora edicion desde las cenizas": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2840770/header.jpg",
    "beyond two souls": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/960990/header.jpg",
    "bluey el videojuego": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2078350/header.jpg",
    "bratz flaunt your fashion": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2088340/header.jpg",
    "dakar 18": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/767390/header.jpg",
    "dakar desert rally": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1839940/header.jpg",
    "dead rising 4 frank s big package": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/543460/header.jpg",
    "deathloop": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1252330/header.jpg",
    "deus ex mankind divided edicion digital de lujo": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/337000/header.jpg",
    "dragon quest xi s ecos de un pasado perdido edicion definitiva": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295510/header.jpg",
    "ender lilies quietus of the knights": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1369630/header.jpg",
    "everybody s golf": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2730810/fc0dcea45adde5a32dcb1111192a68034c1e37c4/header.jpg",
    "f1 manager 2024 edicion deluxe": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2591280/header.jpg",
    "green hell": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/815370/header.jpg",
    "grid legends deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1307710/header.jpg",
    "heavy rain": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/960910/header.jpg",
    "hi fi rush deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817230/header.jpg",
    "hi fi rush": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817230/header.jpg",
    "hunting simulator 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1135910/header.jpg",
    "indiana jones and the great circle premium edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2677660/header.jpg",
    "inscryption": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1092790/header.jpg",
    "jak and daxter bundle": "https://image.api.playstation.com/cdn/UP9000/CUSA02522_00/cRdCagiPl89piUMkaaXz2QLilAopckPN.png",
    "jojo s bizarre adventure all star battle r": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1372110/header.jpg",
    "jojo s bizarre adventure all star battle r ultimate edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1372110/header.jpg",
    "just cause 3": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/225540/header.jpg",
    "just cause 4 gold edition": "https://image.api.playstation.com/vulcan/img/cfn/11307qGmqy1ZvihqcOEioHrr9SL8Ds4sXtIS65WTgyCnjI748HEhb4m6V2CfthjRPGxgbS4pd7f0qSX7dx_NfckIq0kytz4t.png",
    "just cause 4 reloaded": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/517630/header.jpg",
    "kingdom come deliverance ii royal edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
    "kingdom come deliverance royal edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379430/header.jpg",
    "knack": "https://image.api.playstation.com/cdn/UP9000/CUSA00068_00/F1mrq05QV9XXLKTtNpnKfIhOOTDicrDr.png",
    "like a dragon gaiden the man who erased his name deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2375550/header.jpg",
    "like a dragon ishin": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1805480/header.jpg",
    "lost judgment digital deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2058190/header.jpg",
    "mafia ii definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030830/header.jpg",
    "maneater": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/629820/header.jpg",
    "marvel vs capcom fighting collection arcade classics": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2634890/header.jpg",
    "mass effect andromeda deluxe recruit edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1238000/header.jpg",
    "matchpoint tennis championships legends edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1345760/header.jpg",
    "mega man x legacy collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/743890/header.jpg",
    "monster hunter rise sunbreak": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1702/6k8UAbDhMZOU9GdlsCB4lvdp.png",
    "monster hunter rise": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1446780/header.jpg",
    "motogp 23": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2100160/header.jpg",
    "moving out": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/996770/header.jpg",
    "moving out 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1641700/header.jpg",
    "mxgp 2020 the official motocross videogame": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1259800/header.jpg",
    "my hero academia all s justice edicion ultimate": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2362050/e63898c933214573be0648eb652d327f893a0bdb/header.jpg",
    "my hero academia all s justice": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2362050/e63898c933214573be0648eb652d327f893a0bdb/header.jpg",
    "octopath traveler ii": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1971650/header.jpg",
    "okami hd": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/587620/header.jpg",
    "one piece world seeker": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/755500/header.jpg",
    "one punch man a hero nobody knows": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/991560/header.jpg",
    "pac man world 2 re pac": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2324290/header.jpg",
    "paw patrol on a roll": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/758730/header.jpg",
    "ratchet clank rift apart": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1895880/header.jpg",
    "ride 5 special edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
    "ride 5": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
    "rugby 22": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1475850/header.jpg",
    "rugby 25": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2340870/header.jpg",
    "rust console edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
    "saints row iv re elected": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/206420/header.jpg",
    "scott pilgrim vs the world the game complete edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215260/header.jpg",
    "soulcalibur deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/544750/header.jpg",
    "soulcalibur vi deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/544750/header.jpg",
    "street fighter 30th anniversary collection": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/586200/header.jpg",
    "street fighter v": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/310950/header.jpg",
    "tails of iron tails of iron 2 standard bundle": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1283410/header.jpg",
    "taxi life a city driving simulator": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1351240/header.jpg",
    "the lego movie videogame": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/267530/header.jpg",
    "the texas chain saw massacre": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1433140/header.jpg",
    "tiebreak ace edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2264340/header.jpg",
    "topspin 2k25 edicion deluxe": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1785650/header.jpg",
    "truck driver": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/768180/header.jpg",
    "truck driver gold edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/768180/header.jpg",
    "undisputed championship edition": "https://image.api.playstation.com/vulcan/ap/rnd/202510/0309/e402de2c1beefa09c38e5b070ccaec0b5f0772cba3bbd3e6.png",
    "unravel yarny bundle": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1225560/header.jpg",
    "wrc 8 fia world rally championship": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1004750/header.jpg",
    "wrc generations the fia wrc official game": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1953520/header.jpg",
    "yakuza kiwami 3 dark ties": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3937550/a90df0d7be6d8f1dd5d8eceb796840ff522d002a/header.jpg",
    "a plague tale innocence": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/752590/header.jpg",
    "a plague tale requiem": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1182900/header.jpg",
    "alien isolation the collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/header.jpg",
    "days gone remastered": "days-gone.jpg",
    "devil may cry 5 deluxe vergil": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
    "devil may cry 5 special edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
    "diablo iii eternal collection": "https://image.api.playstation.com/cdn/UP0002/CUSA00242_00/zubzZ7MULOqF7sIY7N8znMxWW8k0xxp9.png",
    "diablo ii iii diablo prime evil collection": "https://image.api.playstation.com/vulcan/ap/rnd/202106/0204/bqsJIzUgiInrvLdjTyTMbE3K.png",
    "dishonored 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/403640/header.jpg",
    "dishonored definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/205100/header.jpg",
    "dishonored death of the outsider lote deluxe": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/614570/header.jpg",
    "dying light 2 stay human digital extras edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/534380/header.jpg",
    "dying light the beast deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
    "fallout 4 game of the year edition subtitulado": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    "fallout 4 game of the year edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    "fatal frame ii crimson butterfly remake": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3920610/f0ca97688410ecb4effbde0b77431443a5172cf8/header.jpg",
    "fatal frame maiden of black water": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1732190/header.jpg",
    "fatal frame mask of the lunar eclipse": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2130460/header.jpg",
    "mortal kombat legacy kollection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3454980/24fece3b770962ade1a94dfb3f134befe97469b9/header.jpg",
    "outlast 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/414700/header.jpg",
    "resident evil": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/304240/header.jpg",
    "resident evil 4 2005": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/254700/header.jpg",
    "resident evil 5": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/21690/header.jpg",
    "resident evil 7 biohazard": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/418370/header.jpg",
    "resident evil 7 gold edition village gold edition": "https://image.api.playstation.com/vulcan/ap/rnd/202301/2006/4awSHeidkc4MhWt7J98SIcRj.png",
    "resident evil code veronica x": "https://image.api.playstation.com/cdn/UP0102/CUSA07104_00/1SByc6guxYutHXu41xOlIjzh1suAqSMr.png",
    "resident evil requiem": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/ce5437442768e38eb575f205ab9397d0264017b0/header.jpg",
    "resident evil revelations": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/222480/header.jpg",
    "resident evil revelations 2 deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/287290/header.jpg",
    "resident evil village": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
    "silent hill f deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2947440/7e5d923ac622bd1775ebc9b5d4b5b0a24bf5ed40/header.jpg",
    "the walking dead the telltale definitive series": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1449690/header.jpg",
    "tomb raider definitive survivor trilogy": "https://image.api.playstation.com/vulcan/ap/rnd/202103/0411/6WCniRsHGdHc6mJU7rOQ6yRu.png",
    "assassin s creed mythology pack": "https://image.api.playstation.com/vulcan/ap/rnd/202011/1020/rAbRudGTOKbY15mVDdlxtfMw.png",
    "assetto corsa": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/244210/header.jpg",
    "battlefield 4 premium edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238860/header.jpg",
    "battlefield v definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1238810/header.jpg",
    "battlefield 1 revolution": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1238840/header.jpg",
    "captain tsubasa rise of new champions": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1163550/header.jpg",
    "captain tsubasa rise of new champions ultimate edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1163550/header.jpg",
    "crash bandicoot crashiversary bundle": "https://image.api.playstation.com/vulcan/img/rnd/202111/1823/eJC5Gvrsie9cGJsmHQHMZrWp.png",
    "crash bandicoot quadrilogy bundle": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1378990/header.jpg",
    "dirt 5 year one edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1038250/header.jpg",
    "far cry 4 far cry primal bundle": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/298110/731cff7e53820cb83436f93bfa86e493f6a0af45/header.jpg",
    "far cry anthology bundle": "https://image.api.playstation.com/vulcan/ap/rnd/202110/1419/sj7H2Xu61ieZeQB8oYlkzW7v.png",
    "final fantasy vii rebirth": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2909400/64a1006a85342c7d3e4b1e1b8e562fee2dc86578/header.jpg",
    "final fantasy xv royal edition": "https://image.api.playstation.com/cdn/UP0082/CUSA01633_00/kzdAiZGWkY7vPpmkRetq7MhOOvtrkGgW.png",
    "final fantasy xvi complete edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2515020/header.jpg",
    "infamous first light": "https://image.api.playstation.com/cdn/UP9000/CUSA00575_00/ckxb96CizzzMlK4MQ9RCRSzinkHx3QfW.png",
    "lego ninjago la pelicula video game": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/640590/header.jpg",
    "lego star wars the force awakens deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/438640/header.jpg",
    "lego star wars the skywalker saga deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
    "lego the incredibles": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/818320/header.jpg",
    "life is strange 2 temporada completa": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/532210/header.jpg",
    "mega man 11": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/742300/header.jpg",
    "mlb the show 26": "https://image.api.playstation.com/vulcan/ap/rnd/202607/0816/791b0f1880e27c1d8f52187daea36abfe5fd3b0ff1144007.png",
    "need for speed deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1262540/header.jpg",
    "need for speed payback": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2510/VOSSvGjCpMF0uj9qQtmW6AnH.png",
    "need for speed rivals complete edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1262600/header.jpg",
    "need for speed unbound palace edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1846380/eacea0635efb7af9054f6b299060fee32404ace7/header.jpg",
    "nier replicant": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1113560/header.jpg",
    "nier automata game of the yorha edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg",
    "one piece pirate warriors 4": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1089090/header.jpg",
    "one piece pirate warriors 4 legendary edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1089090/header.jpg",
    "overcooked overcooked 2": "https://image.api.playstation.com/vulcan/img/cfn/11307qfloPmpI8WsxGaDJX00ygDP-kP3o9I_RFK2iSaUAF3Q8zEL-9k9tgMCZbhiNSjSDNUrA3979J55HkTijrsT0CEwtn9Y.png",
    "overcooked 2 gourmet edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/728880/9305414f49b2f7aee7f7198dc507d6b66383fdd6/header.jpg",
    "payday 2 crimewave edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/218620/header.jpg",
    "pragmata": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3357650/e32e168b25ed68a0cf6264c220c07e96c2abfb56/header.jpg",
    "ready or not digital deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1144200/header.jpg",
    "riders republic": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2290180/header.jpg",
    "shadow of the colossus": "https://image.api.playstation.com/vulcan/img/rnd/202010/2319/XtqYrG2LWer39eExYBsh9J5x.png",
    "sifu deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2138710/header.jpg",
    "sniper elite 4": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/312660/header.jpg",
    "snowrunner": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1465360/header.jpg",
    "sonic superstars edicion digital deluxe en colaboracion con lego": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2022670/header.jpg",
    "sonic x shadow generations digital deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2513280/header.jpg",
    "star wars jedi fallen order deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172380/header.jpg",
    "star wars jedi survivor deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
    "star wars battlefront ultimate edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237980/header.jpg",
    "tekken 8 season 2 deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg",
    "tennis world tour 2 ace edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1223910/header.jpg",
    "titanfall 2 standard edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg",
    "watch dogs 1 watch dogs 2 gold editions bundle": "https://image.api.playstation.com/cdn/UP0001/CUSA04459_00/KQ7Sal3VNFaiZ9TuSMV3sMNehmSYewdm.png",
    "watch dogs 1 watch dogs 2 standard editions": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/447040/header.jpg",
    "watch dogs complete edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/243470/header.jpg",
    "wrc 10 deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1462810/header.jpg",
    "yakuza like a dragon": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1235140/header.jpg",
    "yakuza like a dragon legendary hero edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1235140/header.jpg",
    "doom 2016": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379720/header.jpg",
    "doom eternal deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
    "dying light essentials edition": "https://image.api.playstation.com/vulcan/ap/rnd/202603/0308/63ac1d0e60a2dc6f3536a94100dd02fa934ad4e792dbd862.png",
    "grand theft auto v premium edition": "gta 5.jpg",
    "astro bot": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png",
    "marvel s spider man miles morales ultimate edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/header.jpg",
    "marvel s wolverine digital deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202605/2215/a69481c5fa50fe19f42896d84fb7cbf37ab8646801a93322.png",
    "death stranding 2 on the beach": "https://image.api.playstation.com/vulcan/ap/rnd/202511/2115/ae183c63bbeb38d05ecce96aa7f693b4a3769a1835020b63.png",
    "007 first light deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202612/1010/19a97b9a9b66fe45886ea17187047d6b5032ad41e043b44b.png",
    "mafia the old country definitive edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1941540/d06980bb8f41737ca68da8eed40079347db09c84/header.jpg",
    "horizon zero dawn remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2561580/header.jpg",
    "rise of the ronin": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1340990/header.jpg",
    "hitman world of assassination": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1659040/header.jpg",
    "metal gear solid v the definitive experience": "https://image.api.playstation.com/vulcan/ap/rnd/202010/0205/xaOrA7ZIur35LkfIzxtOECFv.png",
    "metal gear solid master collection vol 1": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2815/11d0dbc5e72685640d62c9848170615d220d91d690181b82.png",
    "tom clancy s ghost recon wildlands": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/460930/header.jpg",
    "arma reforger": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1874880/header.jpg",
    "dayz": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/221100/header.jpg",
    "control ultimate edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
    "batman arkham knight": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg",
    "just cause 3 xxl edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/225540/header.jpg",
    "mad max": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/234140/header.jpg",
    "sleeping dogs definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/307690/header.jpg",
    "wolfenstein alt history collection": "https://image.api.playstation.com/vulcan/img/rnd/202010/0617/IyQxwa0g5juCEUla4YWzQqkF.png",
    "bully canis canem edit": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12200/header.jpg",
    "the warriors": "https://image.api.playstation.com/cdn/UP1004/CUSA03515_00/Uqzi77fB6sYXGujSKLVUYcvA4Wgvb4li.png",
    "manhunt": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12130/header.jpg",
    "max payne": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12140/header.jpg",
    "assassin s creed the ezio collection": "https://image.api.playstation.com/cdn/UP0001/CUSA05008_00/4M2SL5I24y6PCYbyFpQJOGzq14NJXGsw.png",
    "assassin s creed odyssey gold edition espanol": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/812140/header.jpg",
    "assassin s creed odyssey gold edition": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
    "assassin s creed unity": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289650/header.jpg",
    "assassin s creed syndicate": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/368500/header.jpg",
    "assassin s creed rogue remastered": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/311560/header.jpg",
    "far cry 5": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/552520/header.jpg",
    "far cry 6 gold edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg",
    "far cry 4 gold edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/298110/731cff7e53820cb83436f93bfa86e493f6a0af45/header.jpg",
    "far cry primal": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/371660/header.jpg",
    "watch dogs legion deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2239550/header.jpg",
    "dark souls remastered": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570940/header.jpg",
    "dark souls ii scholar of the first sin": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/335300/header.jpg",
    "dark souls iii": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
    "diablo iv standard edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg",
    "the elder scrolls v skyrim special edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
    "nioh 2": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1325200/header.jpg",
    "lords of the fallen": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2307/5b5caedff1afc1f8e36bafb49abe2a55baf873e0fd84fcd8.png",
    "mount blade ii bannerlord": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/261550/header.jpg",
    "kingdom hearts hd 1 5 2 5 remix": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2552430/header.jpg",
    "lost soul aside": "https://image.api.playstation.com/vulcan/ap/rnd/202412/0610/39ce4e6e838bf8def364426e97677d54e4775ac0f076ebf2.png",
    "dragon ball z kakarot daima edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/851850/header.jpg",
    "naruto x boruto ultimate ninja storm connections deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
    "naruto shippuden ultimate ninja storm legacy": "https://image.api.playstation.com/cdn/UP0700/CUSA06417_00/C4VX5QgxOcdZOEZOr3tW7ELZer3Y9nGC.png",
    "captain tsubasa 2 world fighters": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2172910/714df3514b1166414caef8c31b092f5786e8245d/header.jpg",
    "tekken 8 advanced edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg",
    "tekken 7 originals edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/389730/header.jpg",
    "ufc 6 ultimate edition": "https://image.api.playstation.com/vulcan/ap/rnd/202604/2216/83baec5746075ec3e379c096dfe68111095c91cb7139a633.png",
    "the crew motorfest deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2698940/header.jpg",
    "the crew 2 special edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/646910/header.jpg",
    "wreckfest": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/228380/header.jpg",
    "silent hill f": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0704/e81b1e0b80b2001d8a5070c5c465cbc7246e02d1da39fe76.png",
    "the quarry deluxe edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1577120/header.jpg",
    "phasmophobia": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg",
    "the forest": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/242760/header.jpg",
    "subnautica": "https://image.api.playstation.com/vulcan/img/rnd/202009/3006/C76j3lYg8BNBWJRSYtI2ONbo.png",
    "dead island definitive edition": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/383150/header.jpg",
    "stray": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg",
    "sackboy a big adventure": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1599660/header.jpg",
    "ratchet clank": "https://image.api.playstation.com/cdn/UP9000/CUSA01047_00/XUMI7tohtY97NG57Aj6UAvrYKxFA9e2C.png",
    "spyro reignited trilogy": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/996580/header.jpg",
    "gang beasts": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/285900/header.jpg",
    "castle crashers remastered": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/204360/header.jpg",
    "teenage mutant ninja turtles shredder s revenge": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1361510/header.jpg",
    "grand theft auto vi": "gta6-rockstar-official.jpg",
    "assassin s creed black flag resynced": "https://image.api.playstation.com/vulcan/ap/rnd/202603/1215/0962bc91a4952e6433367fcfec38b7e0655c6bd29b431712.png",
    "assassin s creed shadows": "https://image.api.playstation.com/vulcan/ap/rnd/202412/2018/6d3fddf363563ef352c729c8f5077056ab342fd0a9daae9b.png",
    "assassin s creed mirage": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1718/phwiQjbJddEg979YucUoP3Vr.png",
    "assassin s creed origins gold edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
    "assassin s creed iii remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/911400/header.jpg",
    "assassin s creed triple pack black flag unity syndicate": "https://image.api.playstation.com/cdn/UP0001/CUSA02389_00/xHAziVxDjR4Y3XVGxafPAt2W0Olb4cUp.png",
    "alan wake 2 deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202305/2420/c3daf3037feb797d9e71b81618e3b5ff3ff1f9609db5a4a2.png",
    "control resonant": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3669870/dea88cff595dbbf2bf6eb2a306dca9b80c6871ee/header_alt_assets_0.jpg",
    "crash bandicoot bundle n sane trilogy ctr nitro fueled": "https://image.api.playstation.com/vulcan/img/cfn/11307iJs-Ep_n_cx8jipRTakObh2Ve0GnSyyvGGHvZRgjlPMcjzP0LBCIq2qEkPZrNrJLxAeAkjbsLuuvKVtv1A74WIY0lMp.png",
    "crash team racing nitro fueled spyro game bundle": "https://image.api.playstation.com/vulcan/img/cfn/11307bJJuTo3QQpiyOQvDANqB0dVR421HchsSQxgmkKzgs6EJqODRtwD-1rtmMMQglCia5TV5MaL4dUQQNLfqSroUYkj6n4N.png",
    "doom the dark ages": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/346673e154a94c7d1dba15de4040b8f148dd3aafda800100.png",
    "dragon ball fighterz fighterz edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
    "dragon ball xenoverse time travel edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/323470/header.jpg",
    "ea star wars triple bundle": "https://image.api.playstation.com/vulcan/ap/rnd/202011/2414/copGTNiYBEI8pQ4lb2LAeCsO.png",
    "far cry 3 classic edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220240/3848aafeb6e5cff40cbf6210c34413f3034150da/header.jpg",
    "far cry new dawn deluxe edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
    "five nights at freddy s security breach": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/747660/header.jpg",
    "kingdom hearts all in one package": "https://image.api.playstation.com/cdn/UP0082/CUSA12031_00/weJ4jcOJffCFNa15KgMxk1lE0dQlz0cg.png",
    "lego harry potter collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2950340/header.jpg",
    "lego marvel collection": "https://image.api.playstation.com/cdn/UP1018/CUSA08469_00/aLcrEmFtgB80apqsb02vipBzyLhVi8nI.png",
    "marvel s guardians of the galaxy": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1088850/bdbf8be37e665ba0e6f44111e3665d280f13ed16/header.jpg",
    "metal gear solid master collection vol 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3859630/31d5f5ef4a143bf915429e307f37cab6e2939678/header.jpg",
    "nba 2k27": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4356430/9152438fde7de9f4c20b4fd9072ba69f844dacab/header.jpg",
    "need for speed hot pursuit remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1328660/header.jpg",
    "overcooked all you can eat": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1243830/header.jpg",
    "plants vs zombies garden warfare 2": "https://image.api.playstation.com/vulcan/img/cfn/11307YFDJMt5Tu8yoFydBr-B4BRHqIUvnM77Alg1Ie4IA3ZUov81EovIwmzbB3QF5CXqju5lXSDFoyfdqo6_iAiuEtczt7hS.png",
    "plants vs zombies replanted": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3654560/2a3015b525e5d4da6d2c1a517d0a8c1504b1eee8/header.jpg",
    "red dead redemption": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2668510/header.jpg",
    "resident evil triple pack": "https://image.api.playstation.com/cdn/UP0102/CUSA03856_00/uincMhd4YSCSmAXNaYHlMlTsKxcBuGg4.png",
    "sonic frontiers": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237320/header.jpg",
    "sonic mania": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/584400/header.jpg",
    "sonic racing crossworlds": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2486820/05bd63661af5e8786b51aed30931af5012f8b762/header_alt_assets_20.jpg",
    "star wars jedi bundle edition": "https://image.api.playstation.com/vulcan/ap/rnd/202409/1220/3baa1b25be4a2b2da1874ffef6e71eb833fb2df0e9f73a35.png",
    "tony hawk s pro skater 1 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2395210/header.jpg",
    "warhammer 40 000 space marine 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
    "ace combat 8 wings of theve": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2288340/eafc0bd06e9872144cfe3ec344ee697c24532775/header_alt_assets_0.jpg",
    "battlefield 2042": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/header.jpg",
    "burnout paradise remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238080/header.jpg",
    "clive barker s hellraiser revival": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551980/d1e7111b93b6a8b3eb029908887648348c2c55e6/header.jpg",
    "crimson desert enhanced": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3321460/236f3814be7a97d86831800691b6096d449222a8/header.jpg",
    "crysis remastered trilogy": "https://image.api.playstation.com/vulcan/ap/rnd/202109/0918/3fCbQEdSfvtpcrqESCX7e0gA.png",
    "demon slayer kimetsu no yaiba the hinokami chronicles": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1704/JzL1NLQvok7Pghe9W5PP2XNV.png",
    "demon slayer kimetsu no yaiba the hinokami chronicles 2": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1707/5838807383baec8d94aaad989ca3f7c654e1efc2a1da66c2.png",
    "devil may cry hd collection 4se bundle": "https://image.api.playstation.com/cdn/UP0102/CUSA09407_00/EPWah8q3QqBhWFwFRs1sgHF42oZjNrtm.png",
    "final fantasy vii remake digital deluxe edition": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
    "gears of war reloaded": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2523720/2ba5d8203b18c38fb2d10b14e92a285a850f08ab/header.jpg",
    "god of war sons of sparta": "https://image.api.playstation.com/vulcan/ap/rnd/202602/0519/7260437aae9056d5bd34225e4fce98ca8bb0ef1cd8e6471f.png",
    "gran turismo 7 25th anniversary digital deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0710/f6af4f523c9237bf301d969d188e1a5cfd592d923cb3d1cc.png",
    "halo campaign evolved": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2806050/30d8542d35d7919b34e5f5dbe955d04c3f99e6da/header.jpg",
    "kingdom hearts iii": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2552450/header.jpg",
    "l a noire": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/110800/header.jpg",
    "marvel tokon fighting souls": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3787240/943fda32c11b3e3f451458ffa95a4adca1f316a4/header.jpg",
    "mass effect legendary edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1328670/header.jpg",
    "motogp 26": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3875050/b53a48a0eb23496725d62cd610096ce95a8491f1/header.jpg",
    "naruto to boruto shinobi striker": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/633230/header.jpg",
    "ninja gaiden 2 black": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3287520/header.jpg",
    "ninja gaiden 4": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2627260/header.jpg",
    "ninja gaiden master collection": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1580780/header.jpg",
    "nioh 3": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0401/835b207c01d1b02c29229e73fba0da13b914148c8b8bd4ed.png",
    "palworld": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/3b8e3d031e8e660378eaf91fa5c0f6722c5ea8a8/header.jpg",
    "persona 3 reload": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
    "saros": "https://image.api.playstation.com/vulcan/ap/rnd/202509/2318/78549217df5077bea107700e077d04be6a9a4b0dfbcd821a.png",
    "sekiro shadows die twice game of the year edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
    "silent hill 2 silent hill f standard dual pack": "https://image.api.playstation.com/vulcan/ap/rnd/202510/0707/b9a19761356ca608e6fda3f551d5549e1ed09f2eba1e283f.png",
    "split fiction": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg",
    "star wars outlaws": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
    "stellar blade edicion completa": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3489700/header.jpg",
    "the first berserker khazan": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2680010/header.jpg",
    "tom clancy s ghost recon breakpoint": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2231380/3e05f31b9aa9fd29b9709f035e73761a908e9fbe/header.jpg",
    "wo long fallen dynasty": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448440/header.jpg",
    "wolfenstein ii the new colossus": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/612880/header.jpg",
    "call of duty modern warfare ii": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595230/ce4d5e53b36cb9d3c4309d1df72bf8663bbbc7ef/header.jpg",
    "call of duty modern warfare": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2000950/header.jpg",
    "gran turismo 7": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
    "cuphead the delicious last course": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/YtVQxeryHysv6WmGGAaIZnx5.png",
    "ghost of tsushima director s cut": "https://image.api.playstation.com/vulcan/ap/rnd/202106/2322/c16gs6a7lbAYzPf7ZTikbH1c.png",
    "helldivers 2 super citizen edition": "https://image.api.playstation.com/vulcan/ap/rnd/202309/2117/3fe5f0891356f4c9988336e68bb9d2b6d29bed389e57cab4.png",
    "dead island 2": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1012/V6WJkRhfNIQ3ePfAmrLSfGng.png",
    "dragon s dogma 2": "https://image.api.playstation.com/vulcan/ap/rnd/202311/0203/37bd2f7293cecbc4045d33578d487127ccaa1840eb15eeb5.png",
    "onimusha way of the sword": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1308/79a186e6a055909cfeb66264230ad3d76915587b0269cd0d.png",
    "returnal digital deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202011/3009/602G2eMHHKudXKkt4qohOMlk.png",
    "prince of persia the lost crown": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0701/de64753172dca1b06fc9ec1cd4abaeaa7f12ff7ac98f5a19.png",
    "the last of us complete": "https://image.api.playstation.com/vulcan/ap/rnd/202504/0118/0f05dcc2c1623e6c88a698ba91de0d214e928134b03e6b04.png",
    "dead rising deluxe remaster": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0701/83c9162c472c03b32bdf5701e17108ec849b63a5d3ae6e40.png",
    "hello neighbor 2": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0613/249503ec6c4aa1d4c2fd6fbc5350fadaa32a13697c5bb2fc.png",
    "immortals fenyx rising": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2221920/header.jpg",
    "nioh the complete edition": "https://image.api.playstation.com/cdn/UP9000/CUSA07113_00/jWylxQVXjKEdCjHrpFRIq6mtF7CwnUh7.png",
    "the king of fighters xv deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202108/0606/ppbtLTfUwT9XKhBMH4eKbmvH.png",
    "monster hunter stories 3 twisted reflection": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1005/d3bddde70d5167a8df11eb231c2ec045f7b8dcb89559ad6c.png",
    "dragon quest iii hd 2d remake": "https://image.api.playstation.com/vulcan/ap/rnd/202405/1508/2d8a60c46eb99acc83c22ebd4024acec0beee526c5acb0cf.png",
    "dragon quest vii reimagined": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2811/b2e2d208028f8ab569e95d58f3903a9e7147ea8708b6d9c3.png",
    "like a dragon infinite wealth ultimate edition": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png",
    "like a dragon pirate yakuza in hawaii deluxe edition": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png",
    "the last guardian": "https://image.api.playstation.com/vulcan/img/rnd/202010/2318/3jnbbEumNaIlpdlyrq7pQUXe.png",
    "resident evil 2": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0204/uDFoGvnMTTCLVmTwjj0njGWC.png",
    "resident evil 3": "https://image.api.playstation.com/vulcan/ap/rnd/202206/0206/WmriZBRlSeXWEEDLJOWW7MdW.png",
    "ea sports fc 25": "fc25.jpg",
    "dragon ball fighterz": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
    "devil may cry 5": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
    "death stranding digital deluxe edition": "https://image.api.playstation.com/vulcan/img/rnd/202010/2715/ccTNECyr1IGEMh28b63gZzOv.png",
    "assassin s creed origins": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
    "far cry new dawn": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
    "avatar frontiers of pandora": "https://image.api.playstation.com/vulcan/ap/rnd/202306/0113/38ad0cc5b92af440d46ccebf5d1f271213d656684fce3385.png",
    "black myth wukong": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2117/bd406f42e9352fdb398efcf21a4ffe575b2306ac40089d21.png",
    "baldur s gate 3": "https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/ba706e54d68d10a0eb6ab7c36cdad9178c58b7fb7bb03d28.png",
    "ghost of yotei complete edition": "https://image.api.playstation.com/vulcan/ap/rnd/202607/2723/890df32c227f619c5bd80e9f34ba2be53d0fea4b1615adee.png",
    "elden ring nightreign": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2901/9ff4b9fde2b7dce20fa282961454b7a81695d598eb5c7404.png",
    "call of duty black ops 6": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2921/4b45cf4b319a65e05f6e4f87a22c7b91d2e7e8aeb247b61f.png",
    "call of duty black ops 7": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2119/8c163e488e9e46b842889e773a8d6807b52f9d0e00b05652.png",
    "metal gear solid snake eater": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0513/d35b305652ee922a72b4020bd5d6ef36675cf526dd4945d1.png",
    "minecraft": "https://image.api.playstation.com/vulcan/ap/rnd/202407/0401/670c294ded3baf4fa11068db2ec6758c63f7daeb266a35a1.png",
    "hollow knight silksong": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2503/a560ebf6368c109fb1d883bb2231f5ca2597e9aec435d742.png",
    "starfield": "https://image.api.playstation.com/vulcan/ap/rnd/202602/2416/936885b92da764db51a40d174c4d36453f7a2581aa495ffd.png",
    "armored core vi fires of rubicon": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/f9336cf87ddc9d5996606fd2e7f5e4e6a6bbc5131845d665.png",
    "ark survival ascended": "https://image.api.playstation.com/vulcan/ap/rnd/202308/3119/62c379ea2d70eeffdaa610992087f7162ceb5d036a49aa9a.png",
    "silent hill townfall": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1407/420dcf45979ace1b7c97122a2dc0eb479428590ecab89c2b.png",
    "mortal kombat elder god bundle": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2318/12e5e1f3bdbeb4f489ca18a20a99d03ac4973a8b81261c98.png",
    "mafia definitive edition": "https://image.api.playstation.com/vulcan/ap/rnd/202006/1023/35jaBRLW6kV4wfF3bi0nxRIH.png",
    "sonic x shadow generations": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2308/1efd5c197776d8dd5d5c79261559cd5947b0d52fc23e1174.png",
    "sonic superstars": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2416/9fb7d209dbb62357ddd5c305f6019a97238fc1bd1b540560.png",
    "sniper elite 5": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2116/59jHCjMBRhuRhPUKUUy2gkNd.png",
    "injustice 2": "https://image.api.playstation.com/vulcan/img/cfn/11307E5KevhsRf1A5fO5J5E6EyFwwYnr6PfrU-17MkMzM7lQz-m0j3Ozngwgx2dRUSpQNOHegfxi7c8dz9nl2DtRdkwDstMw.png",
    "like a dragon infinite wealth": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png",
    "like a dragon pirate yakuza in hawaii": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png",
    "assassin s creed odyssey": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
    "back 4 blood": "back-4-blood-ultimate.jpg",
    "borderlands 3": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
    "dying light the beast": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
    "final fantasy vii remake": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
    "forza horizon 5": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
    "lego star wars the skywalker saga": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
    "naruto x boruto ultimate ninja storm connections": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
    "robocop rogue city": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png"
};

const MASTER_TITLE_OVERRIDES = {
    "gran turismo 7 25th anniversary digital deluxe edition": "Gran Turismo 7",
    "until dawn version 2015 ps4": "Until Dawn",
    "dead by daylight edicion jason": "Dead by Daylight",
    "dragon age inquisition deluxe edition": "Dragon Age™: Inquisition Deluxe Edition",
    "for honor standard edition": "FOR HONOR™ STANDARD EDITION",
    "legacy of kain soul reaver 1 2 remastered": "Legacy of Kain™ Soul Reaver 1&2 Remastered",
    "lego batman 3 mas alla de gotham edicion deluxe": "LEGO® Batman™ 3: Más allá de Gotham Edición Deluxe",
    "lego marvel super heroes 2": "LEGO® Marvel Super Heroes 2",
    "lego marvel super heroes": "LEGO® Marvel™ Super Heroes",
    "middle earth shadow of mordor game of the year edition": "Middle-earth™: Shadow of Mordor™-Game of the Year Edition",
    "middle earth shadow of war definitive edition": "Middle-earth™: Shadow of War™ Definitive Edition",
    "monster hunter world": "MONSTER HUNTER: WORLD™",
    "persona 5 royal ultimate edition": "Persona 5 Royal",
    "plants vs zombies battle for neighborville": "Plants vs. Zombies: Battle for Neighborville™",
    "south park the fractured but whole gold edition": "South Park™: The Fractured but Whole™ Gold Edition",
    "the evil within subtitulado": "The Evil Within",
    "avatar frontiers of pandora edicion desde las cenizas": "Avatar: Frontiers of Pandora™",
    "beyond two souls": "BEYOND: Two Souls™",
    "bratz flaunt your fashion": "Bratz™: Flaunt Your Fashion",
    "f1 manager 2024 edicion deluxe": "F1® Manager 2024 Edición Deluxe",
    "knack": "Knack™",
    "mass effect andromeda deluxe recruit edition": "Mass Effect™: Andromeda – Deluxe Recruit Edition",
    "motogp 23": "MotoGP™23",
    "scott pilgrim vs the world the game complete edition": "Scott Pilgrim vs. The World™: The Game – Complete Edition",
    "soulcalibur deluxe edition": "SOULCALIBUR VI Deluxe Edition",
    "the lego movie videogame": "The LEGO® Movie Videogame",
    "diablo ii iii diablo prime evil collection": "Diablo® II + III (Diablo® Prime Evil Collection)",
    "dishonored definitive edition": "Dishonored® Definitive Edition",
    "dishonored death of the outsider lote deluxe": "Dishonored®: Death of the Outsider™ - Lote Deluxe",
    "fallout 4 game of the year edition subtitulado": "Fallout 4: Game of the Year Edition",
    "resident evil 4 2005": "Resident Evil 4 (2005)",
    "assassin s creed mythology pack": "Assassin's Creed Mythology Pack",
    "battlefield 4 premium edition": "Battlefield 4™ Premium Edition",
    "battlefield 1 revolution": "Battlefield™ 1 Revolution",
    "crash bandicoot crashiversary bundle": "Crash Bandicoot™ - Crashiversary Bundle",
    "crash bandicoot quadrilogy bundle": "Crash Bandicoot™ - Quadrilogy Bundle",
    "lego ninjago la pelicula video game": "LEGO® NINJAGO® La Película: Video Game",
    "lego star wars the force awakens deluxe edition": "LEGO® Star Wars™: The Force Awakens Deluxe Edition",
    "lego star wars the skywalker saga deluxe edition": "LEGO Star Wars: The Skywalker Saga",
    "lego the incredibles": "LEGO® The Incredibles",
    "mlb the show 26": "MLB® The Show™ 26",
    "need for speed deluxe edition": "Need for Speed™ Deluxe Edition",
    "need for speed payback": "Need for Speed™ Payback",
    "need for speed rivals complete edition": "Need for Speed™ Rivals: Complete Edition",
    "need for speed unbound palace edition": "Need for Speed™ Unbound Palace Edition",
    "nier automata game of the yorha edition": "NieR: Automata™ Game of the YoRHa Edition",
    "payday 2 crimewave edition": "PAYDAY 2: Crimewave Edition",
    "riders republic": "Riders Republic™",
    "sonic superstars edicion digital deluxe en colaboracion con lego": "SONIC SUPERSTARS - Edición digital Deluxe en colaboración con LEGO®",
    "star wars jedi fallen order deluxe edition": "STAR WARS Jedi: Fallen Order™ Deluxe Edition",
    "star wars jedi survivor deluxe edition": "STAR WARS Jedi: Survivor™ Deluxe Edition",
    "star wars battlefront ultimate edition": "STAR WARS™ Battlefront™ Ultimate Edition",
    "titanfall 2 standard edition": "Titanfall™ 2: Standard Edition",
    "watch dogs complete edition": "WATCH_DOGS™ COMPLETE EDITION",
    "assassin s creed odyssey gold edition espanol": "Assassin's Creed® Odyssey - Gold Edition",
    "dragon ball fighterz fighterz edition": "DRAGON BALL FighterZ",
    "devil may cry 5 special edition": "Devil May Cry 5",
    "ride 5 special edition": "RIDE 5",
    "death stranding director s cut digital deluxe edition": "DEATH STRANDING Digital Deluxe Edition",
    "assassin s creed origins gold edition": "Assassin's Creed Origins",
    "far cry new dawn deluxe edition": "Far Cry New Dawn",
    "like a dragon infinite wealth ultimate edition": "Like a Dragon: Infinite Wealth",
    "like a dragon pirate yakuza in hawaii deluxe edition": "Like a Dragon: Pirate Yakuza in Hawaii",
    "assassin s creed odyssey gold edition": "Assassin's Creed Odyssey",
    "back 4 blood edicion ultimate": "Back 4 Blood",
    "borderlands 3 ultimate edition": "Borderlands 3",
    "dying light the beast deluxe edition": "Dying Light: The Beast",
    "final fantasy vii remake digital deluxe edition": "FINAL FANTASY VII REMAKE",
    "forza horizon 5 edicion deluxe": "Forza Horizon 5",
    "naruto x boruto ultimate ninja storm connections deluxe edition": "NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS",
    "robocop rogue city alex murphy edition": "RoboCop: Rogue City",
    "atomic heart gold edition": "Atomic Heart"
};

// Mapa de precios, disponibilidad y ediciones actualizados (Lista Descuentos de Fin de Año 2 - Primaria lista / Secundaria 72%)
const BF2_PRICE_AND_EDITION_OVERRIDES = {
    "007 first light deluxe edition": {
        "price_primary": 34874,
        "price_secondary": 25100,
        "price_primary_ps4": 34874,
        "price_secondary_ps4": 25100,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed odyssey gold edition": {
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
                "id": "426__standard"
            },
            {
                "id": "426__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 7600,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/cdn/EP0001/CUSA12041_00/GVmA6CvvOJfjkQsXB7bbhnMQsfNfJfgp.png"
            }
        ]
    },
    "assassin s creed syndicate": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": 16500,
        "price_secondary_ps4": 9600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "assetto corsa competizione": {
        "price_primary": 6996,
        "price_secondary": 5000,
        "price_primary_ps4": 6996,
        "price_secondary_ps4": 5000,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assetto corsa": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "price_primary_ps4": 11872,
        "price_secondary_ps4": 8500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "a way out": {
        "price_primary": 7500,
        "price_secondary": 4400,
        "price_primary_ps4": 7500,
        "price_secondary_ps4": 4400,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "batman arkham collection": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "battlefield 4 premium edition": {
        "price_primary": 7000,
        "price_secondary": 4100,
        "price_primary_ps4": 7000,
        "price_secondary_ps4": 4100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "battlefield 1": {
        "price_primary": 7000,
        "price_secondary": 4100,
        "price_primary_ps4": 7000,
        "price_secondary_ps4": 4100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "battlefield 6": {
        "price_primary": 18800,
        "price_secondary": 10900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "battlefield v definitive edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "borderlands 3 ultimate edition": {
        "price_primary": 4500,
        "price_secondary": 2600,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 4500,
                "priceSecondary": 2600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
                "id": "108__standard"
            },
            {
                "key": "super_deluxe",
                "name": "Super Deluxe Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2322/4hbCDBET2tJsBEszKxO8o33c.png",
                "id": "108__super_deluxe"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "borderlands 4": {
        "price_primary": 24300,
        "price_secondary": 14100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 24300,
                "priceSecondary": 14100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/7c5546b3439d6f2a871b6d1e957b1718fe629bb5b064b8da.png",
                "id": "46__standard"
            },
            {
                "id": "46__super_deluxe",
                "key": "super_deluxe",
                "name": "Super Deluxe Edition",
                "pricePrimary": 43100,
                "priceSecondary": 25000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202506/0210/f6d5bad2e5f3ac0e4955c13922699c918917d271fada7fbb.png"
            }
        ]
    },
    "call of duty black ops 3 con zombis": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Zombies Chronicles Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "codblack3.jpg",
                "id": "35__standard"
            },
            {
                "id": "35__deluxe",
                "key": "deluxe",
                "name": "Zombies Chronicles Deluxe",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "codblack3.jpg"
            }
        ]
    },
    "captain tsubasa rise of new champions ultimate edition": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "price_primary_ps4": 11872,
        "price_secondary_ps4": 8500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "cyberpunk 2077": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4tKNFj9C00giTzYtH8PF1.png",
                "id": "66__standard"
            },
            {
                "key": "ultimate_ps5",
                "name": "Ultimate Edition (PS5)",
                "pricePrimary": 37206,
                "priceSecondary": 26800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202311/2812/d2a44736cace2e6cb1a8244455e8890b0afb17d663552e7d.png",
                "id": "66__ultimate_ps5"
            }
        ],
        "price_primary_ps4": 21000,
        "price_secondary_ps4": 12200,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dragon ball sparking zero": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2216/cbb03393f0ab1149f2b89a8194ce19e596a24fa5bec6526a.png",
                "id": "8__standard"
            },
            {
                "id": "8__legendary",
                "key": "legendary",
                "name": "Legendary Edition",
                "pricePrimary": 71600,
                "priceSecondary": 41500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/2422/2d17d481310a0b5d110d0533aea79988ce05e3cb930775b4.png"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "far cry primal": {
        "price_primary": 10400,
        "price_secondary": 6000,
        "price_primary_ps4": 10400,
        "price_secondary_ps4": 6000,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "far cry 5": {
        "price_primary": 15200,
        "price_secondary": 8800,
        "price_primary_ps4": 15200,
        "price_secondary_ps4": 8800,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "far cry 6 gold edition": {
        "price_primary": 11130,
        "price_secondary": 8000,
        "price_primary_ps4": 11130,
        "price_secondary_ps4": 8000,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "forza horizon 5 edicion deluxe": {
        "price_primary": 25100,
        "price_secondary": 14600,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25100,
                "priceSecondary": 14600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
                "id": "51__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 39900,
                "priceSecondary": 23100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202502/0323/d808653f2c2453e79433628e31f673ef3976c6771d39228a.png",
                "id": "51__premium"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "grand theft auto the trilogy definitive edition": {
        "price_primary": 20800,
        "price_secondary": 12100,
        "price_primary_ps4": 20800,
        "price_secondary_ps4": 12100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "it takes two": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "kingdom come deliverance royal edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "kingdom come deliverance ii royal edition": {
        "price_primary": 27700,
        "price_secondary": 16100,
        "has_editions": true,
        "editions_list": [
            {
                "id": "190__royal",
                "key": "royal",
                "name": "Royal Edition",
                "pricePrimary": 27700,
                "priceSecondary": 16100,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg"
            },
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1208/05a84ce968125d79fa36484c5a756a1c8d9b05622aae21c1.png",
                "id": "190__standard"
            },
            {
                "key": "saga_bundle",
                "name": "Saga Bundle",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2312/df6288df60198041f45b00b1900a2e892f84a0d0b526634b.png",
                "id": "190__saga_bundle"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "lego batman el legado del caballero de la noche": {
        "price_primary": 42200,
        "price_secondary": 24500,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 42200,
                "priceSecondary": 24500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/1316/3302f35b66691aa405aee31624c0c95fe73081be8e0c75bb.png",
                "id": "48__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 53400,
                "priceSecondary": 31000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/1118/04a1dccd62834eabfac097824ab1c352ea2b39ca8a092228.png",
                "id": "48__deluxe"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "lego dc super villains": {
        "price_primary": 9646,
        "price_secondary": 6900,
        "price_primary_ps4": 9646,
        "price_secondary_ps4": 6900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "lego star wars the skywalker saga deluxe edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
                "id": "300__standard"
            },
            {
                "key": "galactic",
                "name": "Galactic Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/1320/nsr5lNmBzoKtqx8SkzagdRKF.png",
                "id": "300__galactic"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "mafia the old country definitive edition": {
        "price_primary": 29892,
        "price_secondary": 21500,
        "price_primary_ps4": 29892,
        "price_secondary_ps4": 21500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "marvel s wolverine digital deluxe edition": {
        "price_primary": 48442,
        "price_secondary": 34900,
        "price_primary_ps4": 48442,
        "price_secondary_ps4": 34900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "metro saga bundle": {
        "price_primary": 8162,
        "price_secondary": 5900,
        "price_primary_ps4": 8162,
        "price_secondary_ps4": 5900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "middle earth shadow of war definitive edition": {
        "price_primary": 7314,
        "price_secondary": 5300,
        "price_primary_ps4": 7314,
        "price_secondary_ps4": 5300,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "naruto shippuden ultimate ninja storm trilogy": {
        "price_primary": 16112,
        "price_secondary": 11600,
        "price_primary_ps4": 16112,
        "price_secondary_ps4": 11600,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "need for speed deluxe edition": {
        "price_primary": 8900,
        "price_secondary": 6400,
        "price_primary_ps4": 8900,
        "price_secondary_ps4": 6400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "need for speed heat": {
        "price_primary": 7600,
        "price_secondary": 5500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/3121/Xz6kd2CORZxe8JnfNJwvA35A.png",
                "id": "69__standard"
            },
            {
                "id": "69__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 8800,
                "priceSecondary": 5100,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307N1Juv68y8uNp4wQSfMgsCkchOdKIxajevhh8K8-4F00hO-gJw_fy9-SYdKSDO8zj1fvwnLYvrbKmMNS-wv0hLIyZM1P.png"
            }
        ]
    },
    "need for speed payback": {
        "price_primary": 7600,
        "price_secondary": 5500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2510/VOSSvGjCpMF0uj9qQtmW6AnH.png",
                "id": "306__standard"
            },
            {
                "id": "306__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 9900,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/cdn/UP0006/CUSA05999_00/1kc41QDibiE675TsA4EDBnlgx8NcWgFL.png"
            }
        ]
    },
    "need for speed rivals complete edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "need for speed unbound": {
        "price_primary": 8800,
        "price_secondary": 5100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8800,
                "priceSecondary": 5100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/2212/wN4mS0adbyqFvKLTTgdBor67.png",
                "id": "50__standard"
            },
            {
                "id": "50__ultimate_collection",
                "key": "ultimate_collection",
                "name": "Ultimate Collection",
                "pricePrimary": 14500,
                "priceSecondary": 8400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202410/1419/14c01a05e7a3897365d77740cec4ed287e95b33a143ff89f.png"
            }
        ]
    },
    "plants vs zombies battle for neighborville": {
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": 10600,
        "price_secondary_ps4": 6100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil raccoon city edition": {
        "price_primary": 14310,
        "price_secondary": 10300,
        "price_primary_ps4": 14310,
        "price_secondary_ps4": 10300,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ready or not digital deluxe edition": {
        "price_primary": 34874,
        "price_secondary": 25100,
        "price_primary_ps4": 34874,
        "price_secondary_ps4": 25100,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "red dead redemption 2": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": 16500,
        "price_secondary_ps4": 9600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil 4 remake": {
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil 7 biohazard": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil 7 gold edition village gold edition": {
        "price_primary": 20800,
        "price_secondary": 12100,
        "price_primary_ps4": 20800,
        "price_secondary_ps4": 12100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "star wars jedi fallen order deluxe edition": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "star wars jedi survivor deluxe edition": {
        "price_primary": 12500,
        "price_secondary": 7200,
        "price_primary_ps4": 14300,
        "price_secondary_ps4": 8300,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "tekken 7 originals edition": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11872,
                "priceSecondary": 8500,
                "image": "https://image.api.playstation.com/cdn/UP0700/CUSA05972_00/4yfeeKKfJdD5WzDQsoiM3xrcqPlpDLm7.png",
                "id": "450__standard"
            },
            {
                "key": "definitive",
                "name": "Definitive Edition",
                "pricePrimary": 20670,
                "priceSecondary": 14900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202111/0900/tnJcV1aI2q86pNHyyoXb8Py8.png",
                "id": "450__definitive"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "tekken 8 season 2 deluxe edition": {
        "price_primary": 25546,
        "price_secondary": 18400,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/0312/aff71a0ced271048f5079b1fcf715bcb45110efc13e9704a.png",
                "id": "328__standard"
            },
            {
                "key": "season2_ultimate",
                "name": "Season 2 Ultimate Edition",
                "pricePrimary": 62646,
                "priceSecondary": 45100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202503/1823/e7103bcfbf01cdf24c7485cdc0b7cddcf3ab1bc66bbb3312.png",
                "id": "328__season2_ultimate"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the crew motorfest deluxe edition": {
        "price_primary": 14310,
        "price_secondary": 10300,
        "price_primary_ps4": 11872,
        "price_secondary_ps4": 8500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the crew 2 special edition": {
        "price_primary": 11024,
        "price_secondary": 7900,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11024,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2708/28833b618429cfe5f65d24ea11933ae62e3308ea7d2015be.png",
                "id": "453__standard"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 17066,
                "priceSecondary": 12300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1613/a1eXEcc7kQdiuQDsUYfDhq2k.png",
                "id": "453__gold"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the witcher 3 wild hunt remastered": {
        "price_primary": 20670,
        "price_secondary": 14900,
        "price_primary_ps4": 20670,
        "price_secondary_ps4": 14900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "arc raiders": {
        "price_primary": 20670,
        "price_secondary": 14900,
        "price_primary_ps4": 20670,
        "price_secondary_ps4": 14900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "atomic heart gold edition": {
        "price_primary": 19398,
        "price_secondary": 14000,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 19398,
                "priceSecondary": 14000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202209/2815/SSru3b0CYWviMXfW6bYgaWlX.png",
                "id": "99__standard"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 34874,
                "priceSecondary": 25100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202604/0713/3c4732ba6bad2bc03e092fa09fa450ae405039fe8bf88ab5.png",
                "id": "99__ultimate"
            },
            {
                "id": "99__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/668580/header.jpg"
            }
        ],
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "avatar frontiers of pandora edicion desde las cenizas": {
        "price_primary": 17066,
        "price_secondary": 12300,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 17066,
                "priceSecondary": 12300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/0113/38ad0cc5b92af440d46ccebf5d1f271213d656684fce3385.png",
                "id": "163__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3009/e551516408647e86f667c4326b12d31b3f4c6cd8419ba86a.png",
                "id": "163__complete"
            },
            {
                "key": "from_the_ashes",
                "name": "From The Ashes Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3008/91303772a4abc7862d8f2829abc6c2293dd7f63ce3319813.png",
                "id": "163__from_the_ashes"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar"
    },
    "back 4 blood edicion ultimate": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "back-4-blood-ultimate.jpg",
                "id": "78__standard"
            },
            {
                "id": "78__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 6100,
                "priceSecondary": 3500,
                "image": "back-4-blood-ultimate.jpg"
            }
        ]
    },
    "clair obscur expedition 33": {
        "price_primary": 39220,
        "price_secondary": 28200,
        "price_primary_ps4": 39220,
        "price_secondary_ps4": 28200,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dead space digital deluxe edition": {
        "price_primary": 8800,
        "price_secondary": 5100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dying light 2 stay human digital extras edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dying light essentials edition": {
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dying light the beast deluxe edition": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
                "id": "256__standard"
            },
            {
                "key": "rl_definitive",
                "name": "RL Definitive Edition",
                "pricePrimary": 44096,
                "priceSecondary": 31700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/756ea11bae4aa2e1af95b779079a58e1d56b6d3fd106789d.png",
                "id": "256__rl_definitive"
            },
            {
                "id": "256__definitive",
                "key": "definitive",
                "name": "Definitive Edition",
                "pricePrimary": 44800,
                "priceSecondary": 26000,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3008130/header.jpg"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "final fantasy vii rebirth": {
        "price_primary": 8900,
        "price_secondary": 6400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8900,
                "priceSecondary": 6400,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2909400/64a1006a85342c7d3e4b1e1b8e562fee2dc86578/header.jpg",
                "id": "293__standard"
            },
            {
                "id": "293__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 12500,
                "priceSecondary": 7200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/3008/14981b706fb092042e01696cdce2af4d9c4ded0dd345578c.png"
            }
        ]
    },
    "final fantasy xvi complete edition": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "indiana jones and the great circle premium edition": {
        "price_primary": 42200,
        "price_secondary": 24500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "jurassic world evolution 2": {
        "price_primary": 16112,
        "price_secondary": 11600,
        "price_primary_ps4": 16112,
        "price_secondary_ps4": 11600,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "jurassic world evolution 3": {
        "price_primary": 44096,
        "price_secondary": 31700,
        "price_primary_ps4": 44096,
        "price_secondary_ps4": 31700,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "lies of p overture bundle": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "little nightmares enhanced edition": {
        "price_primary": 6700,
        "price_secondary": 4800,
        "price_primary_ps4": 6700,
        "price_secondary_ps4": 4800,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "little nightmares ii": {
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": 13900,
        "price_secondary_ps4": 8100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "metro exodus gold edition": {
        "price_primary": 6200,
        "price_secondary": 3600,
        "price_primary_ps4": 6200,
        "price_secondary_ps4": 3600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "monster hunter rise sunbreak": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "has_editions": true,
        "editions_list": [
            {
                "key": "rise_deluxe",
                "name": "Rise Deluxe Edition",
                "pricePrimary": 11872,
                "priceSecondary": 8500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1702/6k8UAbDhMZOU9GdlsCB4lvdp.png",
                "id": "202__rise_deluxe"
            },
            {
                "key": "sunbreak_deluxe",
                "name": "Rise + Sunbreak Deluxe",
                "pricePrimary": 19398,
                "priceSecondary": 14000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/1304/2ac7dcc9ebe4e71cb5e7450b336e5a663a0937a63a0c20f4.png",
                "id": "202__sunbreak_deluxe"
            },
            {
                "key": "rise",
                "name": "Monster Hunter Rise",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202211/1504/KzeHCTuoWLV4Cl7wkDA2YwCo.png",
                "id": "202__rise"
            },
            {
                "key": "rise_sunbreak",
                "name": "Rise + Sunbreak",
                "pricePrimary": 11200,
                "priceSecondary": 6500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/1304/60641aa29bb861e3e5df9819ccf03bac7acc996c1c99e4b5.png",
                "id": "202__rise_sunbreak"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "monster hunter world iceborne master edition": {
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "robocop rogue city alex murphy edition": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png",
                "id": "149__standard"
            },
            {
                "id": "149__collection",
                "key": "collection",
                "name": "Collection",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2014/464a4d7b4ec33c958e8c6649331687c94b21c1315544a60f.png"
            }
        ]
    },
    "sifu deluxe edition": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "price_primary_ps4": 11872,
        "price_secondary_ps4": 8500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "star wars battlefront 2": {
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "the quarry deluxe edition": {
        "price_primary": 9116,
        "price_secondary": 6600,
        "price_primary_ps4": 8162,
        "price_secondary_ps4": 5900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "titanfall 2 standard edition": {
        "price_primary": 6700,
        "price_secondary": 4800,
        "price_primary_ps4": 6700,
        "price_secondary_ps4": 4800,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ufc 6 ultimate edition": {
        "price_primary": 43672,
        "price_secondary": 31400,
        "price_primary_ps4": 43672,
        "price_secondary_ps4": 31400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "undisputed championship edition": {
        "price_primary": 23900,
        "price_secondary": 17200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "watch dogs legion deluxe edition": {
        "price_primary": 25546,
        "price_secondary": 18400,
        "price_primary_ps4": 25546,
        "price_secondary_ps4": 18400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed mirage": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202208/1718/phwiQjbJddEg979YucUoP3Vr.png",
                "id": "470__standard"
            },
            {
                "key": "master_assassin",
                "name": "Master Assassin Edition",
                "pricePrimary": 27700,
                "priceSecondary": 16100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202310/1616/d14eefb1f917461bb74c9ef9c823cffe6cf2b41b732a16b4.png",
                "id": "470__master_assassin"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18300,
                "priceSecondary": 13200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2714/d7a1f9339c13b4284fcba2acd8d5e4ba2867fa6ef3b8b857.png",
                "id": "470__deluxe"
            }
        ],
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "doom the dark ages": {
        "price_primary": 25546,
        "price_secondary": 18400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/346673e154a94c7d1dba15de4040b8f148dd3aafda800100.png",
                "id": "478__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/1405/5a9411754439a02d29f43dc71e6a5a953a087111c863d381.png",
                "id": "478__premium"
            }
        ],
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "demon slayer kimetsu no yaiba the hinokami chronicles": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/1704/JzL1NLQvok7Pghe9W5PP2XNV.png",
                "id": "509__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25546,
                "priceSecondary": 18400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/2115/yvl4t3kO54WQ2cn1E5X0Mh2U.png",
                "id": "509__deluxe"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 31600,
                "priceSecondary": 22800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/2105/17888caa136dd07ab9980c7b042a8f6e25271d92ef8a3f1c.png",
                "id": "509__ultimate"
            }
        ],
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "demon slayer kimetsu no yaiba the hinokami chronicles 2": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1707/5838807383baec8d94aaad989ca3f7c654e1efc2a1da66c2.png",
                "id": "510__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202504/1708/d72be95d4323860178ab7ec934abafd9d7f4f4dc14916072.png",
                "id": "510__deluxe"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 37100,
                "priceSecondary": 26700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/2501/783985cb42a39091b768dd2f6a1234afc8378cb50ee2bb17.png",
                "id": "510__ultimate"
            }
        ],
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "halo campaign evolved": {
        "price_primary": 29892,
        "price_secondary": 21500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29892,
                "priceSecondary": 21500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1321/a0d52445fcb5d96d66a361b6759d1b8b959c4644cea70714.png",
                "id": "516__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 43672,
                "priceSecondary": 31400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/0420/f7dd2757e9378536fdae3001061c90c839a2e69d6b18224d.png",
                "id": "516__premium"
            }
        ],
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "call of duty modern warfare ii": {
        "price_primary": 23000,
        "price_secondary": 16600,
        "price_primary_ps4": 23000,
        "price_secondary_ps4": 16600,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "call of duty modern warfare": {
        "price_primary": 17500,
        "price_secondary": 12600,
        "price_primary_ps4": 17500,
        "price_secondary_ps4": 12600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "gran turismo 7": {
        "price_primary": 28500,
        "price_secondary": 20500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "is_offer": true,
        "old_price_primary": 39000,
        "discount": "-23%",
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition (PS5)",
                "pricePrimary": 28500,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
                "id": "463__standard"
            },
            {
                "key": "standard_ps4",
                "name": "Standard Edition (PS4)",
                "pricePrimary": 20800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
                "id": "463__standard_ps4"
            },
            {
                "key": "25th_anniversary_deluxe",
                "name": "25th Anniversary Digital Deluxe Edition",
                "pricePrimary": 39600,
                "priceSecondary": 23000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0710/f6af4f523c9237bf301d969d188e1a5cfd592d923cb3d1cc.png",
                "id": "463__25th_anniversary_deluxe"
            }
        ],
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "gran turismo 7 25th anniversary digital deluxe edition": {
        "price_primary": 28500,
        "price_secondary": 20500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "is_offer": true,
        "old_price_primary": 39000,
        "discount": "-23%",
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition (PS5)",
                "pricePrimary": 28500,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png"
            },
            {
                "key": "25th_anniversary_deluxe",
                "name": "25th Anniversary Digital Deluxe Edition",
                "pricePrimary": 39220,
                "priceSecondary": 28200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0710/f6af4f523c9237bf301d969d188e1a5cfd592d923cb3d1cc.png"
            },
            {
                "key": "standard_ps4",
                "name": "Standard Edition (PS4)",
                "pricePrimary": 20800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png"
            }
        ],
        "out_of_stock_visibility": "mostrar"
    },
    "cuphead the delicious last course": {
        "price_primary": 19100,
        "price_secondary": 9500,
        "price_primary_ps4": 19100,
        "price_secondary_ps4": 9500,
        "is_offer": true,
        "old_price_primary": 25000,
        "discount": "-24%",
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed black flag resynced": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 44800,
        "price_secondary": 26000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "assassin s creed shadows": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202412/2018/6d3fddf363563ef352c729c8f5077056ab342fd0a9daae9b.png",
                "id": "469__standard"
            },
            {
                "id": "469__premium",
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 48900,
                "priceSecondary": 28400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202508/2815/823fe7dc9bccf2a6158871332fc63409e0b4671613a275c0.png"
            }
        ]
    },
    "assassin s creed iii remastered": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "deleted": false
    },
    "assassin s creed triple pack black flag unity syndicate": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 23700,
        "price_secondary": 13700,
        "price_primary_ps4": 23700,
        "price_secondary_ps4": 13700,
        "deleted": false
    },
    "alan wake 2 deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "control resonant": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 47600,
        "price_secondary": 27600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "crash bandicoot bundle n sane trilogy ctr nitro fueled": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 7700,
        "price_secondary": 4500,
        "price_primary_ps4": 7700,
        "price_secondary_ps4": 4500,
        "deleted": false
    },
    "dragon ball xenoverse time travel edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ea star wars triple bundle": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 7700,
        "price_secondary": 4500,
        "price_primary_ps4": 7700,
        "price_secondary_ps4": 4500,
        "deleted": false
    },
    "far cry 3 classic edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "five nights at freddy s security breach": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "kingdom hearts all in one package": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 44800,
        "price_secondary": 26000,
        "price_primary_ps4": 44800,
        "price_secondary_ps4": 26000,
        "deleted": false
    },
    "lego harry potter collection": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 7000,
        "price_secondary_ps4": 4100,
        "deleted": false
    },
    "lego marvel collection": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": 10600,
        "price_secondary_ps4": 6100,
        "deleted": false
    },
    "marvel s guardians of the galaxy": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": 10600,
        "price_secondary_ps4": 6100,
        "deleted": false
    },
    "metal gear solid master collection vol 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "nba 2k27": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "need for speed hot pursuit remastered": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 4800,
        "price_secondary": 2800,
        "price_primary_ps4": 4800,
        "price_secondary_ps4": 2800,
        "deleted": false
    },
    "overcooked all you can eat": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "plants vs zombies garden warfare 2": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "deleted": false
    },
    "plants vs zombies replanted": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "red dead redemption": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": 21000,
        "price_secondary_ps4": 12200,
        "deleted": false
    },
    "resident evil triple pack": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "sonic frontiers": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": 13900,
        "price_secondary_ps4": 8100,
        "deleted": false
    },
    "sonic mania": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "star wars jedi bundle edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "tony hawk s pro skater 1 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "warhammer 40 000 space marine 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ace combat 8 wings of theve": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "battlefield 2042": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 5300,
        "price_secondary": 3100,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "deleted": false
    },
    "burnout paradise remastered": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "clive barker s hellraiser revival": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "crimson desert enhanced": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "crysis remastered trilogy": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "devil may cry hd collection 4se bundle": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "final fantasy vii remake digital deluxe edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
                "id": "512__standard"
            },
            {
                "id": "512__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 11600,
                "priceSecondary": 6700,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307T0vPiiGfDpR_Ni5Un5FbQVxwIajUBC9pqjcdLh9pMc8bG6HiVSuqpR8SdJ-_6AiJMKhnX2j6QenTHzFrxWKIJ0X4Sdx.png"
            },
            {
                "id": "512__intergrade",
                "key": "intergrade",
                "name": "INTERGRADE (PS5)",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1515/0GxrqnoNV8rIHsGCE1hjAKSF.png"
            },
            {
                "id": "512__intergrade_deluxe",
                "key": "intergrade_deluxe",
                "name": "INTERGRADE Deluxe (PS5)",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1804/Cr3MBavGa1JoZnnfzZ8Urzej.png"
            }
        ]
    },
    "gears of war reloaded": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "god of war sons of sparta": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 25100,
        "price_secondary": 14600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "kingdom hearts iii": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "l a noire": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 5700,
        "price_secondary": 3300,
        "price_primary_ps4": 5700,
        "price_secondary_ps4": 3300,
        "deleted": false
    },
    "marvel tokon fighting souls": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "mass effect legendary edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "deleted": false
    },
    "motogp 26": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 25100,
        "price_secondary": 14600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "naruto to boruto shinobi striker": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ninja gaiden 2 black": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "ninja gaiden 4": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 35400,
        "price_secondary": 20500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "ninja gaiden master collection": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "nioh 3": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 29300,
        "price_secondary": 17000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29300,
                "priceSecondary": 17000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0401/835b207c01d1b02c29229e73fba0da13b914148c8b8bd4ed.png",
                "id": "526__standard"
            },
            {
                "id": "526__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 54300,
                "priceSecondary": 31500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/0402/f742d7b3a1c0306e927c807bf218e5d65a9f82c128a35bcf.png"
            }
        ]
    },
    "palworld": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "persona 3 reload": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 23214,
        "price_secondary": 16700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 23214,
                "priceSecondary": 16700,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
                "id": "528__standard"
            },
            {
                "id": "528__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 25500,
                "priceSecondary": 14800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2807/5c56b94067d4469d428d6d259adb6f800b1193b04a396dae.png"
            },
            {
                "id": "528__premium",
                "key": "premium",
                "name": "Digital Premium Edition",
                "pricePrimary": 32300,
                "priceSecondary": 18700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2601/333c9751b0c84a97d59eb6237a328c73df2a4066d43dded7.png"
            }
        ]
    },
    "saros": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "sekiro shadows die twice game of the year edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "deleted": false
    },
    "silent hill 2 silent hill f standard dual pack": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "split fiction": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "stellar blade edicion completa": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 29900,
        "price_secondary": 17300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "the first berserker khazan": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "wo long fallen dynasty": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "wolfenstein ii the new colossus": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ea sports fc 27": {
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "fc 27sta.avif",
                "id": "1__standard"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 47000,
                "priceSecondary": 33800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202607/2322/78e0ba12f88a79c454b6b17d1638f2ae0b2943f1dbc98a17.png",
                "id": "1__ultimate"
            }
        ],
        "deleted": false
    },
    "marvel s spider man 2": {
        "price_primary": 29500,
        "price_secondary": 18500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29500,
                "priceSecondary": 18500,
                "image": "spiderman2.jpg",
                "id": "5__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 38000,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/1301/bf9002aa05ee78610179d978eb5f1cb877cfd81828507f33.png",
                "id": "5__digital_deluxe"
            }
        ]
    },
    "astro bot": {
        "price_primary": 39200,
        "price_secondary": 27400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 39200,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png",
                "id": "401__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 46700,
                "priceSecondary": 33600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1405/ff051a4d51b516ec54e33ffa0eeabcd641632ffc6f5d03d4.png",
                "id": "401__digital_deluxe"
            }
        ]
    },
    "death stranding 2 on the beach": {
        "price_primary": 39200,
        "price_secondary": 27400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 39200,
                "priceSecondary": 27400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/2115/ae183c63bbeb38d05ecce96aa7f693b4a3769a1835020b63.png",
                "id": "404__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 46700,
                "priceSecondary": 33600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202503/0316/45a0dd4b9682d43459606d901be075e645621f5ef52be212.png",
                "id": "404__digital_deluxe"
            }
        ]
    },
    "assassin s creed valhalla": {
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 10600,
                "priceSecondary": 6100,
                "image": "assasimvalha.jpg",
                "id": "31__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/1908/cL56NlIExh6iTw6gbcIvmUQ0.png",
                "id": "31__deluxe"
            },
            {
                "key": "ragnarok",
                "name": "Ragnarök Edition",
                "pricePrimary": 24700,
                "priceSecondary": 17800,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2206/TEWtiC5LVtpSL7fEGQhGCOEu.png",
                "id": "31__ragnarok"
            },
            {
                "id": "31__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 7600,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/0415/ftIpLCoyHCsWzH3EjYH6B9Mh.png"
            }
        ],
        "deleted": false
    },
    "assassin s creed origins gold edition": {
        "price_primary": 4770,
        "price_secondary": 3400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Gold Edition",
                "pricePrimary": 4770,
                "priceSecondary": 3400,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
                "id": "471__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 11900,
                "priceSecondary": 8600,
                "image": "https://image.api.playstation.com/cdn/JP0001/CUSA05640_00/cA59ncBqS6twiLeNgBLxMJ8Kc0elKZhR.png",
                "id": "471__deluxe"
            }
        ]
    },
    "bloodborne": {
        "price_primary": 11000,
        "price_secondary": 7500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7500,
                "image": "bloodborne.jpg",
                "id": "80__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition Bundle",
                "pricePrimary": 17900,
                "priceSecondary": 12900,
                "image": "https://image.api.playstation.com/cdn/UP9000/CUSA00900_00/9EJsLXyKS0S1BRey5nwQBOuYr6EDRbGX.png",
                "id": "80__complete"
            }
        ]
    },
    "devil may cry 5 special edition": {
        "price_primary": 8900,
        "price_secondary": 6400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11870,
                "priceSecondary": 7100,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
                "id": "246__standard"
            },
            {
                "key": "vergil",
                "name": "DMC 5 + Vergil",
                "pricePrimary": 8900,
                "priceSecondary": 6400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3011/rYaiuh9eo4KaCjUjwQsA2xMP.png",
                "id": "246__vergil"
            },
            {
                "key": "deluxe_vergil",
                "name": "Deluxe + Vergil",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3012/TDnes9TlSnHVFG2ueothnDne.png",
                "id": "246__deluxe_vergil"
            },
            {
                "key": "special_ps5",
                "name": "Special Edition (PS5)",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202009/1710/UUnpHLJqLAIJX5HioswiPuAm.png",
                "id": "246__special_ps5"
            }
        ]
    },
    "dragon ball fighterz fighterz edition": {
        "price_primary": 16536,
        "price_secondary": 11900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "FighterZ Edition",
                "pricePrimary": 16536,
                "priceSecondary": 11900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
                "id": "479__standard"
            },
            {
                "key": "legendary",
                "name": "Legendary Edition",
                "pricePrimary": 26900,
                "priceSecondary": 19400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1611/ac1ad581df4da9bb4610aa8e468162cfa483d715a233ed83.png",
                "id": "479__legendary"
            }
        ]
    },
    "far cry new dawn deluxe edition": {
        "price_primary": 11872,
        "price_secondary": 8500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Deluxe Edition",
                "pricePrimary": 11872,
                "priceSecondary": 8500,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
                "id": "483__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 15700,
                "priceSecondary": 11300,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/2UliuhY999uIn5XE2TU3Ao02enmAQLoA.png",
                "id": "483__complete"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 19600,
                "priceSecondary": 14100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/bIbEMffR43bVPOG9o4S3DEwtsxAsccEv.png",
                "id": "483__ultimate"
            }
        ]
    },
    "monster hunter wilds": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2246340/header.jpg",
                "id": "138__standard"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 58800,
                "priceSecondary": 34100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202607/1001/aa8f10d14de307b2ae92afdabb0a94efa1b08bf9ceadc052.png",
                "id": "138__gold"
            }
        ],
        "deleted": false
    },
    "star wars outlaws": {
        "price_primary": 15600,
        "price_secondary": 9000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 15600,
                "priceSecondary": 9000,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2842040/header.jpg",
                "id": "533__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18300,
                "priceSecondary": 13200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202412/0516/7994700a427262e9cbecb1bfcd6fac64cf29d44299137ed3.png",
                "id": "533__deluxe"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 22200,
                "priceSecondary": 16000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1316/a7c5647d750776261c79dd73777ca461fb434d64c5ff5baa.png",
                "id": "533__gold"
            },
            {
                "id": "533__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 33200,
                "priceSecondary": 19300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1223/d11a049864364294cd1fba432f1f7723a2d2ed0a3256fcec.png"
            }
        ],
        "deleted": false
    },
    "street fighter 6": {
        "price_primary": 20000,
        "price_secondary": 14400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "streetfig6.webp",
                "id": "42__standard"
            },
            {
                "key": "fighters_1_2",
                "name": "Years 1-2 Fighters Edition",
                "pricePrimary": 39000,
                "priceSecondary": 22600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/2004/19a29163af7681e5a48728d018de9539d00eb08a6738adec.png",
                "id": "42__fighters_1_2"
            }
        ],
        "deleted": false
    },
    "tom clancy s ghost recon breakpoint": {
        "price_primary": 14310,
        "price_secondary": 10300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 14310,
                "priceSecondary": 10300,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2231380/3e05f31b9aa9fd29b9709f035e73761a908e9fbe/header.jpg",
                "id": "536__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 6100,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202109/0712/PBl8MRpxqYhzALKQe2sfOFp7.png",
                "id": "536__deluxe"
            },
            {
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 7600,
                "priceSecondary": 5500,
                "image": "https://image.api.playstation.com/vulcan/img/rnd/202109/0713/w2VGFO3HIVX4YZ4DwQuQ416V.png",
                "id": "536__gold"
            }
        ]
    },
    "lords of the fallen": {
        "price_primary": 11400,
        "price_secondary": 6600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11400,
                "priceSecondary": 6600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2307/5b5caedff1afc1f8e36bafb49abe2a55baf873e0fd84fcd8.png",
                "id": "441__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2308/e3e15c28b56aa40ea81bd6cd0218a056cbad1b6867793c80.png",
                "id": "441__deluxe"
            }
        ],
        "deleted": false
    },
    "ratchet clank rift apart": {
        "price_primary": 11450,
        "price_secondary": 6900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11450,
                "priceSecondary": 6900,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1895880/header.jpg",
                "id": "216__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 13900,
                "priceSecondary": 10000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202101/2819/iS8dmkMwS8lAJVBK7Y5BQh8u.png",
                "id": "216__digital_deluxe"
            }
        ]
    },
    "rise of the ronin": {
        "price_primary": 29900,
        "price_secondary": 20900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 29900,
                "priceSecondary": 20900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1340990/header.jpg",
                "id": "408__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 49900,
                "priceSecondary": 35900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0407/da643f7de536950d1c29740cce4576793b3073daef790b8a.png",
                "id": "408__digital_deluxe"
            }
        ]
    },
    "sackboy a big adventure": {
        "price_primary": 26100,
        "price_secondary": 15100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 26100,
                "priceSecondary": 15100,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1599660/header.jpg",
                "id": "462__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 28500,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/img/rnd/202010/2912/22iZlOcD9QSCuGoq6Mt1mkel.png",
                "id": "462__digital_deluxe"
            }
        ],
        "deleted": false
    },
    "sonic racing crossworlds": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2486820/05bd63661af5e8786b51aed30931af5012f8b762/header_alt_assets_20.jpg",
                "id": "499__standard"
            },
            {
                "key": "digital_deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 29000,
                "priceSecondary": 20900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/1807/ae75bea0a40eecfeb2610d970cc4e5b344153bc314b2d546.png",
                "id": "499__digital_deluxe"
            }
        ],
        "deleted": false
    },
    "until dawn": {
        "price_primary": 7500,
        "price_secondary": 5900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 7500,
                "priceSecondary": 5900,
                "image": "until-dawn-2015.jpg",
                "id": "60__standard"
            },
            {
                "key": "ps5_remake",
                "name": "Edición PS5",
                "pricePrimary": 29000,
                "priceSecondary": 20900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202401/2910/d48262b72a5a2daa3ca3aed6c8f42c44f3fdaf2902265a13.png",
                "id": "60__ps5_remake"
            }
        ]
    },
    "ride 5 special edition": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
                "id": "217__standard"
            },
            {
                "key": "special",
                "name": "Special Edition",
                "pricePrimary": 16600,
                "priceSecondary": 12000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/0314/624219ff3358a1239b37e111a8b16b12c933a07a9356f33d.png",
                "id": "217__special"
            }
        ]
    },
    "resident evil village": {
        "price_primary": 11600,
        "price_secondary": 6700,
        "price_primary_ps4": 11600,
        "price_secondary_ps4": 6700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil remake trilogy": {
        "price_primary": 29900,
        "price_secondary": 17300,
        "price_primary_ps4": 29900,
        "price_secondary_ps4": 17300,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil requiem": {
        "price_primary": 39800,
        "price_secondary": 23100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "the last of us parte 2": {
        "price_primary": 22200,
        "price_secondary": 16000,
        "price_primary_ps4": 22200,
        "price_secondary_ps4": 16000,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "final fantasy xv royal edition": {
        "price_primary": 11900,
        "price_secondary": 8600,
        "price_primary_ps4": 11900,
        "price_secondary_ps4": 8600,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "pragmata": {
        "price_primary": 39600,
        "price_secondary": 23000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "cronos the new dawn": {
        "price_primary": 29000,
        "price_secondary": 20900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "detroit become human": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": 11000,
        "price_secondary_ps4": 7900,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dirt rally 2 0": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": 21000,
        "price_secondary_ps4": 12200,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "doom 2016": {
        "price_primary": 5900,
        "price_secondary": 4200,
        "price_primary_ps4": 5900,
        "price_secondary_ps4": 4200,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon quest xi s ecos de un pasado perdido edicion definitiva": {
        "price_primary": 20000,
        "price_secondary": 14400,
        "price_primary_ps4": 20000,
        "price_secondary_ps4": 14400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "far cry anthology bundle": {
        "price_primary": 35900,
        "price_secondary": 25800,
        "price_primary_ps4": 35900,
        "price_secondary_ps4": 25800,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed mythology pack": {
        "price_primary": 31200,
        "price_secondary": 22500,
        "price_primary_ps4": 31200,
        "price_secondary_ps4": 22500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "infamous first light": {
        "price_primary": 8900,
        "price_secondary": 6400,
        "price_primary_ps4": 8900,
        "price_secondary_ps4": 6400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "just cause 4 gold edition": {
        "price_primary": 10100,
        "price_secondary": 7300,
        "price_primary_ps4": 10100,
        "price_secondary_ps4": 7300,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "mortal kombat legacy kollection": {
        "price_primary": 20000,
        "price_secondary": 14400,
        "price_primary_ps4": 20000,
        "price_secondary_ps4": 14400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "naruto shippuden ultimate ninja storm 4": {
        "price_primary": 9300,
        "price_secondary": 6700,
        "price_primary_ps4": 9300,
        "price_secondary_ps4": 6700,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "nier replicant": {
        "price_primary": 7500,
        "price_secondary": 5400,
        "price_primary_ps4": 7500,
        "price_secondary_ps4": 5400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "overcooked overcooked 2": {
        "price_primary": 13100,
        "price_secondary": 9400,
        "price_primary_ps4": 13100,
        "price_secondary_ps4": 9400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "persona 5 royal ultimate edition": {
        "price_primary": 18300,
        "price_secondary": 13200,
        "price_primary_ps4": 18300,
        "price_secondary_ps4": 13200,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar"
    },
    "plants vs zombies garden warfare": {
        "price_primary": 7600,
        "price_secondary": 5500,
        "price_primary_ps4": 7600,
        "price_secondary_ps4": 5500,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "shadow of the colossus": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": 11000,
        "price_secondary_ps4": 7900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the evil within": {
        "price_primary": 6700,
        "price_secondary": 4800,
        "price_primary_ps4": 6700,
        "price_secondary_ps4": 4800,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "tomb raider definitive survivor trilogy": {
        "price_primary": 4200,
        "price_secondary": 3000,
        "price_primary_ps4": 4200,
        "price_secondary_ps4": 3000,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "uncharted the nathan drake collection": {
        "price_primary": 7600,
        "price_secondary": 5500,
        "price_primary_ps4": 7600,
        "price_secondary_ps4": 5500,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "watch dogs 1 watch dogs 2 gold editions bundle": {
        "price_primary": 14500,
        "price_secondary": 10400,
        "price_primary_ps4": 14500,
        "price_secondary_ps4": 10400,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "death stranding director s cut digital deluxe edition": {
        "price_primary": 22600,
        "price_secondary": 16300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar"
    },
    "ghost of tsushima director s cut": {
        "price_primary": 12900,
        "price_secondary": 9300,
        "price_primary_ps4": 10100,
        "price_secondary_ps4": 7300,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "helldivers 2 super citizen edition": {
        "price_primary": 42700,
        "price_secondary": 30700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dead island 2": {
        "price_primary": 6700,
        "price_secondary": 4800,
        "price_primary_ps4": 6700,
        "price_secondary_ps4": 4800,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon s dogma 2": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202311/0203/37bd2f7293cecbc4045d33578d487127ccaa1840eb15eeb5.png",
                "id": "545__standard"
            },
            {
                "key": "dark_arisen",
                "name": "Dark Arisen Edition",
                "pricePrimary": 39900,
                "priceSecondary": 23100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/1204/2f72b83944616f297926b77b592b7edd51e2e4954b7a3755.png",
                "id": "545__dark_arisen"
            }
        ],
        "deleted": false
    },
    "onimusha way of the sword": {
        "price_primary": 55200,
        "price_secondary": 32000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 55200,
                "priceSecondary": 32000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1308/79a186e6a055909cfeb66264230ad3d76915587b0269cd0d.png",
                "id": "546__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 62900,
                "priceSecondary": 36500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1506/e744ab1621033c0313ceaa214b54669115b5beb784d12330.png",
                "id": "546__deluxe"
            },
            {
                "key": "premium_deluxe",
                "name": "Premium Deluxe Edition",
                "pricePrimary": 71600,
                "priceSecondary": 41500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202608/0405/b5922ef518aa4ec1687304ad63a1eb6cc8a9c81b11059b70.png",
                "id": "546__premium_deluxe"
            }
        ],
        "deleted": false
    },
    "returnal digital deluxe edition": {
        "price_primary": 13900,
        "price_secondary": 10000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "prince of persia the lost crown": {
        "price_primary": 13200,
        "price_secondary": 9500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13200,
                "priceSecondary": 9500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0701/de64753172dca1b06fc9ec1cd4abaeaa7f12ff7ac98f5a19.png",
                "id": "548__standard"
            },
            {
                "id": "548__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/0420/722bdd56a1f4f1b9acc640077ea38feeb70313635de728f9.png"
            }
        ]
    },
    "the last of us complete": {
        "price_primary": 56000,
        "price_secondary": 40300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dead rising deluxe remaster": {
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "hello neighbor 2": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202312/0613/249503ec6c4aa1d4c2fd6fbc5350fadaa32a13697c5bb2fc.png",
                "id": "551__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 15700,
                "priceSecondary": 11300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202203/2516/u1LWAkTazSXAgrEnBqNitYJX.png",
                "id": "551__deluxe"
            }
        ],
        "deleted": false
    },
    "immortals fenyx rising": {
        "price_primary": 8000,
        "price_secondary": 5800,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 5800,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2221920/header.jpg",
                "id": "552__standard"
            },
            {
                "id": "552__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202008/1915/lKKNJq4hSkwXmlQ5hGAT8GXl.png"
            }
        ]
    },
    "nioh the complete edition": {
        "price_primary": 22600,
        "price_secondary": 16300,
        "price_primary_ps4": 22600,
        "price_secondary_ps4": 16300,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the king of fighters xv deluxe edition": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": 11000,
        "price_secondary_ps4": 7900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "monster hunter stories 3 twisted reflection": {
        "price_primary": 38500,
        "price_secondary": 22300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 38500,
                "priceSecondary": 22300,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1005/d3bddde70d5167a8df11eb231c2ec045f7b8dcb89559ad6c.png",
                "id": "555__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 48900,
                "priceSecondary": 28400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/1609/62c9579907144edad22ce0bfae8114a17602c43375bb0189.png",
                "id": "555__deluxe"
            }
        ],
        "deleted": false
    },
    "dragon quest iii hd 2d remake": {
        "price_primary": 29000,
        "price_secondary": 20900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon quest vii reimagined": {
        "price_primary": 37100,
        "price_secondary": 26700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "like a dragon infinite wealth ultimate edition": {
        "price_primary": 15600,
        "price_secondary": 9000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "558__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 15600,
                "priceSecondary": 9000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png"
            },
            {
                "id": "558__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 22200,
                "priceSecondary": 16000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/0521/b6a1c3a05915412cc9f41d8c46aebdcd496e70a2b8a4f928.png"
            }
        ]
    },
    "like a dragon pirate yakuza in hawaii deluxe edition": {
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "559__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png"
            },
            {
                "id": "559__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18900,
                "priceSecondary": 13600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/2002/1bd8838ee5dbd6e83af7427dd3dea692b4ca5561d9469b79.png"
            }
        ]
    },
    "the last guardian": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": 11000,
        "price_secondary_ps4": 7900,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "resident evil 2": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "resident evil 3": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "uncharted coleccion legado de ladrones": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "grand theft auto vi": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "ea sports fc 26": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "call of duty modern warfare iii": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "grand theft auto v": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "price_primary": 16500,
        "price_secondary": 9500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9500,
                "image": "gta 5.jpg",
                "id": "6__standard"
            },
            {
                "id": "6__great_white_shark_ps5",
                "key": "great_white_shark_ps5",
                "name": "Great White Shark Bundle (PS5)",
                "pricePrimary": 25900,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/0815/f89463273ffb99f1c4030315c4fdddcdc01535223a80721c.png"
            }
        ]
    },
    "god of war ragnarok": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 29900,
        "price_secondary": 17300,
        "price_primary_ps4": 25100,
        "price_secondary_ps4": 14600,
        "deleted": false
    },
    "mortal kombat 1": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "price_primary": 9300,
        "price_secondary": 5400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null
    },
    "the last of us parte i remake": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "elden ring shadow of the erdtree edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 39000,
        "price_secondary": 22600,
        "price_primary_ps4": 39000,
        "price_secondary_ps4": 22600,
        "deleted": false
    },
    "hogwarts legacy": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8800,
        "price_secondary": 5100,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "deleted": false
    },
    "marvel s spider man game of the year edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8700,
        "price_secondary": 5000,
        "price_primary_ps4": 8700,
        "price_secondary_ps4": 5000,
        "deleted": false
    },
    "uncharted 4 a thief s end": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "mortal kombat xl": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon ball xenoverse 2 deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "fallout 4": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "deleted": false
    },
    "resident evil 9": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ufc 4 deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "call of duty wwii": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "mafia trilogy": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "god of war edicion digital deluxe": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": 16500,
        "price_secondary_ps4": 9600,
        "deleted": false
    },
    "motogp 25": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "call of duty modern warfare 4": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 48400,
        "price_secondary": 28100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 48400,
                "priceSecondary": 28100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/1419/39e532d5d5a31d9113c7fa8f3e4c332af9428613efe01037.png",
                "id": "58__standard"
            },
            {
                "id": "58__vault",
                "key": "vault",
                "name": "Vault Edition",
                "pricePrimary": 74200,
                "priceSecondary": 43000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202605/2020/60be9c36b8646660dc80e99e50483eecb3f99df636adece1.png"
            }
        ]
    },
    "infamous second son": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "horizon forbidden west": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 21000,
        "price_secondary_ps4": 12200,
        "deleted": false
    },
    "wwe 2k26": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "no man s sky": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "resident evil 6": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 7000,
        "price_secondary": 4100,
        "price_primary_ps4": 7000,
        "price_secondary_ps4": 4100,
        "deleted": false
    },
    "lote de red dead redemption": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "outlast trinity": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "days gone": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "mortal kombat 11 ultimate": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "lote mortal kombat 11 ultimate injustice 2 legendary edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dead by daylight": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 16000,
        "price_secondary": 9500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16000,
                "priceSecondary": 9500,
                "image": "dead-by-daylight.jpg",
                "id": "85__standard"
            },
            {
                "id": "85__jason",
                "key": "jason",
                "name": "Jason Edition",
                "pricePrimary": 17200,
                "priceSecondary": 10000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202606/0822/88433457256d7973d3bc95c82d339a2567031c63a8119a7e.png"
            },
            {
                "id": "85__anniversary_10",
                "key": "anniversary_10",
                "name": "10th Anniversary Edition",
                "pricePrimary": 25900,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202611/2418/858895e6d994bd1ea0b70e4782258ea548eb9b8710b25e73.png"
            }
        ]
    },
    "silent hill 2": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 20700,
        "price_secondary": 12000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 20700,
                "priceSecondary": 12000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/2000/IgwsFz9BiBrFvyV7pIWpoVgd.png",
                "id": "86__standard"
            },
            {
                "id": "86__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202404/2513/cbb048cb3953c4316cb64d7cd30310707206f4f46e94a8d6.png"
            }
        ]
    },
    "mortal kombat 1 definitive edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "formula 1 25 pack 2026": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "deleted": false
    },
    "blasphemous blasphemous 2 bundle": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "bleach rebirth of souls": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "borderlands legendary collection": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "demon s souls digital deluxe edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 44800,
        "price_secondary": 26000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "lego batman 3 mas alla de gotham edicion deluxe": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "lego marvel super heroes 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "lego marvel super heroes": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "little nightmares iii": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": 21000,
        "price_secondary_ps4": 12200,
        "deleted": false
    },
    "marvel vs capcom infinite deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "middle earth shadow of mordor game of the year edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "reanimal": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "resonance a plague tale legacy": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 44800,
        "price_secondary": 26000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "rise of the tomb raider 20 aniversario": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 5300,
        "price_secondary": 3100,
        "price_primary_ps4": 5300,
        "price_secondary_ps4": 3100,
        "deleted": false
    },
    "shadow of the tomb raider definitive edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 6200,
        "price_secondary": 3600,
        "price_primary_ps4": 6200,
        "price_secondary_ps4": 3600,
        "deleted": false
    },
    "ultimate marvel vs capcom 3": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "world war z aftermath deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "beyond two souls": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "heavy rain": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "hi fi rush deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "jojo s bizarre adventure all star battle r ultimate edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "maneater": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "marvel vs capcom fighting collection arcade classics": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "my hero academia all s justice edicion ultimate": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "rust console edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "a plague tale innocence": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": 9800,
        "price_secondary_ps4": 5700,
        "deleted": false
    },
    "a plague tale requiem": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 19200,
        "price_secondary": 11100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "days gone remastered": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 21000,
        "price_secondary": 12200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false
    },
    "diablo ii iii diablo prime evil collection": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dishonored death of the outsider lote deluxe": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "outlast 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "silent hill f deluxe edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "crash bandicoot crashiversary bundle": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "nier automata game of the yorha edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 17400,
        "price_secondary": 10100,
        "price_primary_ps4": 17400,
        "price_secondary_ps4": 10100,
        "deleted": false
    },
    "one piece pirate warriors 4 legendary edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 19200,
        "price_secondary": 11100,
        "price_primary_ps4": 19200,
        "price_secondary_ps4": 11100,
        "deleted": false
    },
    "payday 2 crimewave edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "star wars battlefront ultimate edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "doom eternal deluxe edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 11400,
        "price_secondary": 6600,
        "price_primary_ps4": 11400,
        "price_secondary_ps4": 6600,
        "deleted": false
    },
    "marvel s spider man miles morales ultimate edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "price_primary": 12400,
        "price_secondary": 7200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null
    },
    "horizon zero dawn remastered": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "hitman world of assassination": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": 28700,
        "price_secondary_ps4": 16600,
        "deleted": false
    },
    "metal gear solid v the definitive experience": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": 13900,
        "price_secondary_ps4": 8100,
        "deleted": false
    },
    "metal gear solid master collection vol 1": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": 13900,
        "price_secondary_ps4": 8100,
        "deleted": false
    },
    "tom clancy s ghost recon wildlands": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "arma reforger": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dayz": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "control ultimate edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 6200,
        "price_secondary": 3600,
        "price_primary_ps4": 6200,
        "price_secondary_ps4": 3600,
        "deleted": false
    },
    "just cause 3 xxl edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "mad max": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "sleeping dogs definitive edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "wolfenstein alt history collection": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "bully canis canem edit": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": 10600,
        "price_secondary_ps4": 6100,
        "deleted": false
    },
    "the warriors": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed the ezio collection": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed unity": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed rogue remastered": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "far cry 4 gold edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "deleted": false
    },
    "dark souls remastered": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dark souls ii scholar of the first sin": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dark souls iii": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "diablo iv standard edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "deleted": false
    },
    "the elder scrolls v skyrim special edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "nioh 2": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "kingdom hearts hd 1 5 2 5 remix": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "lost soul aside": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon ball z kakarot daima edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "naruto x boruto ultimate ninja storm connections deluxe edition": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
                "id": "446__standard"
            },
            {
                "id": "446__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 26500,
                "priceSecondary": 15400,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg"
            }
        ]
    },
    "naruto shippuden ultimate ninja storm legacy": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 29900,
        "price_secondary": 17300,
        "price_primary_ps4": 29900,
        "price_secondary_ps4": 17300,
        "deleted": false
    },
    "captain tsubasa 2 world fighters": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "silent hill f": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 12500,
        "price_secondary": 7200,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 12500,
                "priceSecondary": 7200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0704/e81b1e0b80b2001d8a5070c5c465cbc7246e02d1da39fe76.png",
                "id": "455__standard"
            },
            {
                "id": "455__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 25800,
                "priceSecondary": 15000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202505/0614/a01c437341a76a26b82895aa2028f53bafe73a787383ca63.png"
            }
        ]
    },
    "phasmophobia": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "the forest": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dead island definitive edition": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "stray": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "gang beasts": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "teenage mutant ninja turtles shredder s revenge": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "crash team racing nitro fueled spyro game bundle": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "price_primary": 7700,
        "price_secondary": 4500,
        "price_primary_ps4": 7700,
        "price_secondary_ps4": 4500
    },
    "ea sports fc 25": {
        "price_primary": 14500,
        "price_secondary": 9500,
        "price_primary_ps4": 14500,
        "price_secondary_ps4": 9500,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "the last of us remetered": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "ratchet clank": {
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "dragon ball fighterz": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "FighterZ Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
                "id": "479__standard"
            },
            {
                "key": "legendary",
                "name": "Legendary Edition",
                "pricePrimary": 26900,
                "priceSecondary": 19400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202402/1611/ac1ad581df4da9bb4610aa8e468162cfa483d715a233ed83.png",
                "id": "479__legendary"
            }
        ],
        "deleted": false
    },
    "devil may cry 5": {
        "price_primary": 11870,
        "price_secondary": 7100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11870,
                "priceSecondary": 7100,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
                "id": "246__standard"
            },
            {
                "key": "vergil",
                "name": "DMC 5 + Vergil",
                "pricePrimary": 9300,
                "priceSecondary": 5400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3011/rYaiuh9eo4KaCjUjwQsA2xMP.png",
                "id": "246__vergil"
            },
            {
                "key": "deluxe_vergil",
                "name": "Deluxe + Vergil",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202107/3012/TDnes9TlSnHVFG2ueothnDne.png",
                "id": "246__deluxe_vergil"
            },
            {
                "key": "special_ps5",
                "name": "Special Edition (PS5)",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202009/1710/UUnpHLJqLAIJX5HioswiPuAm.png",
                "id": "246__special_ps5"
            }
        ],
        "deleted": false
    },
    "ride 5": {
        "price_primary": 11000,
        "price_secondary": 7900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 11000,
                "priceSecondary": 7900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1650010/header.jpg",
                "id": "217__standard"
            },
            {
                "key": "special",
                "name": "Special Edition",
                "pricePrimary": 16600,
                "priceSecondary": 12000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/0314/624219ff3358a1239b37e111a8b16b12c933a07a9356f33d.png",
                "id": "217__special"
            }
        ]
    },
    "death stranding digital deluxe edition": {
        "price_primary": 22600,
        "price_secondary": 16300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "persona 5 royal": {
        "price_primary": 18300,
        "price_secondary": 13200,
        "price_primary_ps4": 18300,
        "price_secondary_ps4": 13200,
        "availability": "sin_stock",
        "out_of_stock_visibility": "ocultar"
    },
    "assassin s creed origins": {
        "price_primary": 10600,
        "price_secondary": 6100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 10600,
                "priceSecondary": 6100,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
                "id": "471__standard"
            },
            {
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 11900,
                "priceSecondary": 8600,
                "image": "https://image.api.playstation.com/cdn/JP0001/CUSA05640_00/cA59ncBqS6twiLeNgBLxMJ8Kc0elKZhR.png",
                "id": "471__deluxe"
            },
            {
                "id": "471__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 4700,
                "priceSecondary": 2700,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg"
            }
        ],
        "deleted": false
    },
    "far cry new dawn": {
        "price_primary": 5000,
        "price_secondary": 2900,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Deluxe Edition",
                "pricePrimary": 5000,
                "priceSecondary": 2900,
                "image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/939960/header.jpg",
                "id": "483__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 15700,
                "priceSecondary": 11300,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/2UliuhY999uIn5XE2TU3Ao02enmAQLoA.png",
                "id": "483__complete"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 19600,
                "priceSecondary": 14100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA13917_00/bIbEMffR43bVPOG9o4S3DEwtsxAsccEv.png",
                "id": "483__ultimate"
            }
        ],
        "deleted": false
    },
    "avatar frontiers of pandora": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202306/0113/38ad0cc5b92af440d46ccebf5d1f271213d656684fce3385.png",
                "id": "163__standard"
            },
            {
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3009/e551516408647e86f667c4326b12d31b3f4c6cd8419ba86a.png",
                "id": "163__complete"
            },
            {
                "key": "from_the_ashes",
                "name": "From The Ashes Edition",
                "pricePrimary": 20000,
                "priceSecondary": 14400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202509/3008/91303772a4abc7862d8f2829abc6c2293dd7f63ce3319813.png",
                "id": "163__from_the_ashes"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "black myth wukong": {
        "price_primary": 42200,
        "price_secondary": 24500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "564__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 42200,
                "priceSecondary": 24500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2117/bd406f42e9352fdb398efcf21a4ffe575b2306ac40089d21.png"
            },
            {
                "id": "564__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 48400,
                "priceSecondary": 28100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202405/2122/ac63f546eed35848f4a155a9fa9ee64f0bcd7b2a175dbd78.png"
            }
        ]
    },
    "baldur s gate 3": {
        "price_primary": 45400,
        "price_secondary": 26300,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "ghost of yotei complete edition": {
        "price_primary": 49000,
        "price_secondary": 28400,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "elden ring nightreign": {
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "567__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 28700,
                "priceSecondary": 16600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2901/9ff4b9fde2b7dce20fa282961454b7a81695d598eb5c7404.png"
            },
            {
                "id": "567__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 41600,
                "priceSecondary": 24100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2921/8e28bd3de2aa24394a07a9f7e0b61a86fd33e37e6461528f.png"
            }
        ]
    },
    "call of duty black ops 6": {
        "price_primary": 28700,
        "price_secondary": 16600,
        "price_primary_ps4": 28700,
        "price_secondary_ps4": 16600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "call of duty black ops 7": {
        "price_primary": 35400,
        "price_secondary": 20500,
        "price_primary_ps4": 35400,
        "price_secondary_ps4": 20500,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "metal gear solid snake eater": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "minecraft": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": 16500,
        "price_secondary_ps4": 9600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "hollow knight silksong": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": 16500,
        "price_secondary_ps4": 9600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "starfield": {
        "price_primary": 25900,
        "price_secondary": 15000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "armored core vi fires of rubicon": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "574__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/f9336cf87ddc9d5996606fd2e7f5e4e6a6bbc5131845d665.png"
            },
            {
                "id": "574__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 35400,
                "priceSecondary": 20500,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202304/2800/028dc00001bdd99d6ca4357abf66a476a121e86bf7d80d88.png"
            }
        ]
    },
    "ark survival ascended": {
        "price_primary": 13200,
        "price_secondary": 7700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "silent hill townfall": {
        "price_primary": 35400,
        "price_secondary": 20500,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "mortal kombat elder god bundle": {
        "price_primary": 25100,
        "price_secondary": 14600,
        "price_primary_ps4": 25100,
        "price_secondary_ps4": 14600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "mafia definitive edition": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": 8000,
        "price_secondary_ps4": 4600,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "sonic x shadow generations": {
        "price_primary": 14300,
        "price_secondary": 8300,
        "price_primary_ps4": 14300,
        "price_secondary_ps4": 8300,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "sonic superstars": {
        "price_primary": 19200,
        "price_secondary": 11100,
        "price_primary_ps4": 19200,
        "price_secondary_ps4": 11100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "sniper elite 5": {
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "581__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202202/2116/59jHCjMBRhuRhPUKUUy2gkNd.png"
            },
            {
                "id": "581__complete",
                "key": "complete",
                "name": "Complete Edition",
                "pricePrimary": 28200,
                "priceSecondary": 16400,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202307/2710/956739611c65cb2e57aa6a87b0cea02b9293f5018a2f67f8.png"
            }
        ]
    },
    "subnautica": {
        "price_primary": 9300,
        "price_secondary": 5400,
        "price_primary_ps4": 9300,
        "price_secondary_ps4": 5400,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "injustice 2": {
        "price_primary": 7000,
        "price_secondary": 4100,
        "price_primary_ps4": 7000,
        "price_secondary_ps4": 4100,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "like a dragon infinite wealth": {
        "price_primary": 15600,
        "price_secondary": 9000,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "558__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 15600,
                "priceSecondary": 9000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202308/2906/6f49857e453aaebe72a7b32f07d2ae999be69fac5bbda1ea.png"
            },
            {
                "id": "558__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 22200,
                "priceSecondary": 16000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202309/0521/b6a1c3a05915412cc9f41d8c46aebdcd496e70a2b8a4f928.png"
            }
        ]
    },
    "like a dragon pirate yakuza in hawaii": {
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "id": "559__standard",
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202408/1401/5cbfb4502807fef739169f7e9bdd0cd615d7a86ce4e6af82.png"
            },
            {
                "id": "559__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 18900,
                "priceSecondary": 13600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202409/2002/1bd8838ee5dbd6e83af7427dd3dea692b4ca5561d9469b79.png"
            }
        ]
    },
    "assassin s creed odyssey": {
        "price_primary": 13900,
        "price_secondary": 8100,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/cdn/UP0001/CUSA09311_00/2XEenNH5pD4Ro375xwOG8tBwC9xMfEAE.png",
                "id": "426__standard"
            },
            {
                "id": "426__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 7600,
                "priceSecondary": 4400,
                "image": "https://image.api.playstation.com/cdn/EP0001/CUSA12041_00/GVmA6CvvOJfjkQsXB7bbhnMQsfNfJfgp.png"
            }
        ]
    },
    "back 4 blood": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "back-4-blood-ultimate.jpg",
                "id": "78__standard"
            },
            {
                "id": "78__ultimate",
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 6100,
                "priceSecondary": 3500,
                "image": "back-4-blood-ultimate.jpg"
            }
        ]
    },
    "borderlands 3": {
        "price_primary": 4500,
        "price_secondary": 2600,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 4500,
                "priceSecondary": 2600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2323/p50N4PBK9rNanGYKFecTvac5.png",
                "id": "108__standard"
            },
            {
                "key": "super_deluxe",
                "name": "Super Deluxe Edition",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202010/2322/4hbCDBET2tJsBEszKxO8o33c.png",
                "id": "108__super_deluxe"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "dying light the beast": {
        "price_primary": 30500,
        "price_secondary": 17700,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/5e2a5dac13684c40c91545ab3a6fee50711e4e9eab9ed39e.png",
                "id": "256__standard"
            },
            {
                "id": "256__definitive",
                "key": "definitive",
                "name": "Definitive Edition",
                "pricePrimary": 44800,
                "priceSecondary": 26000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202609/1710/756ea11bae4aa2e1af95b779079a58e1d56b6d3fd106789d.png"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "final fantasy vii remake": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 8000,
        "price_secondary": 4600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307-dNapclgq_VqNtQ98Xp_LxovvAdjd5AknZhd_-k2Cckq9FPtKDXAHk-ODCfvDKChH6hkEO0VLtj7Vk4E-Z8G707oe0N.png",
                "id": "512__standard"
            },
            {
                "id": "512__deluxe",
                "key": "deluxe",
                "name": "Digital Deluxe Edition",
                "pricePrimary": 11600,
                "priceSecondary": 6700,
                "image": "https://image.api.playstation.com/vulcan/img/cfn/11307T0vPiiGfDpR_Ni5Un5FbQVxwIajUBC9pqjcdLh9pMc8bG6HiVSuqpR8SdJ-_6AiJMKhnX2j6QenTHzFrxWKIJ0X4Sdx.png"
            },
            {
                "id": "512__intergrade",
                "key": "intergrade",
                "name": "INTERGRADE (PS5)",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1515/0GxrqnoNV8rIHsGCE1hjAKSF.png"
            },
            {
                "id": "512__intergrade_deluxe",
                "key": "intergrade_deluxe",
                "name": "INTERGRADE Deluxe (PS5)",
                "pricePrimary": 13900,
                "priceSecondary": 8100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202102/1804/Cr3MBavGa1JoZnnfzZ8Urzej.png"
            }
        ]
    },
    "forza horizon 5": {
        "price_primary": 25100,
        "price_secondary": 14600,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 25100,
                "priceSecondary": 14600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png",
                "id": "51__standard"
            },
            {
                "key": "premium",
                "name": "Premium Edition",
                "pricePrimary": 39900,
                "priceSecondary": 23100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202502/0323/d808653f2c2453e79433628e31f673ef3976c6771d39228a.png",
                "id": "51__premium"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "lego star wars the skywalker saga": {
        "price_primary": 8000,
        "price_secondary": 4600,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 8000,
                "priceSecondary": 4600,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202112/2121/qrpfY71rsvMn6beyjgStw3cH.png",
                "id": "300__standard"
            },
            {
                "key": "galactic",
                "name": "Galactic Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202210/1320/nsr5lNmBzoKtqx8SkzagdRKF.png",
                "id": "300__galactic"
            }
        ],
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    },
    "naruto x boruto ultimate ninja storm connections": {
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "price_primary": 16500,
        "price_secondary": 9600,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 16500,
                "priceSecondary": 9600,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg",
                "id": "446__standard"
            },
            {
                "id": "446__deluxe",
                "key": "deluxe",
                "name": "Deluxe Edition",
                "pricePrimary": 26500,
                "priceSecondary": 15400,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg"
            }
        ]
    },
    "robocop rogue city": {
        "price_primary": 9800,
        "price_secondary": 5700,
        "price_primary_ps4": null,
        "price_secondary_ps4": null,
        "availability": "disponible",
        "out_of_stock_visibility": "mostrar",
        "deleted": false,
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 9800,
                "priceSecondary": 5700,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202206/2712/YQbnDNnMNAkVx5CFdOvNyaXH.png",
                "id": "149__standard"
            },
            {
                "id": "149__collection",
                "key": "collection",
                "name": "Collection",
                "pricePrimary": 21000,
                "priceSecondary": 12200,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202510/2014/464a4d7b4ec33c958e8c6649331687c94b21c1315544a60f.png"
            }
        ]
    },
    "atomic heart": {
        "price_primary": 19398,
        "price_secondary": 14000,
        "availability": "disponible",
        "has_editions": true,
        "editions_list": [
            {
                "key": "standard",
                "name": "Standard Edition",
                "pricePrimary": 19398,
                "priceSecondary": 14000,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202209/2815/SSru3b0CYWviMXfW6bYgaWlX.png",
                "id": "99__standard"
            },
            {
                "key": "ultimate",
                "name": "Ultimate Edition",
                "pricePrimary": 34874,
                "priceSecondary": 25100,
                "image": "https://image.api.playstation.com/vulcan/ap/rnd/202604/0713/3c4732ba6bad2bc03e092fa09fa450ae405039fe8bf88ab5.png",
                "id": "99__ultimate"
            },
            {
                "id": "99__gold",
                "key": "gold",
                "name": "Gold Edition",
                "pricePrimary": 30500,
                "priceSecondary": 17700,
                "image": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/668580/header.jpg"
            }
        ],
        "price_primary_ps4": 30500,
        "price_secondary_ps4": 17700,
        "out_of_stock_visibility": "mostrar",
        "deleted": false
    }
};

// Ofertas destacadas nuevas para el Carrusel (respetan si el admin las quita manualmente)
const FEATURED_NEW_CAROUSEL_OFFERS = [
    {
        "id": 463,
        "title": "Gran Turismo 7",
        "editionKey": "standard",
        "editionName": "Standard Edition",
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/303f5701426596a09891f9f33fa93e49ae522d5295b26dce.png",
        "price": 28500,
        "newPrice": 28500,
        "oldPrice": 39000,
        "discount": "-27%",
        "tag": "OFERTA DESTACADA",
        "platform": "PS4 / PS5",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "offerUid": "463__standard"
    }
];

if (typeof window !== 'undefined') {
    window.RETIRED_CATALOG_TITLES = RETIRED_CATALOG_TITLES;
    window.MASTER_COVER_OVERRIDES = MASTER_COVER_OVERRIDES;
    window.MASTER_TITLE_OVERRIDES = MASTER_TITLE_OVERRIDES;
    window.BF2_PRICE_AND_EDITION_OVERRIDES = BF2_PRICE_AND_EDITION_OVERRIDES;
    window.FEATURED_NEW_CAROUSEL_OFFERS = FEATURED_NEW_CAROUSEL_OFFERS;
    window.RESTORED_CATALOG_TITLES = ["black myth wukong","baldur s gate 3","ghost of yotei complete edition","elden ring nightreign","call of duty black ops 6","call of duty black ops 7","metal gear solid snake eater","minecraft","hollow knight silksong","starfield","armored core vi fires of rubicon","ark survival ascended","silent hill townfall","mortal kombat elder god bundle","mafia definitive edition","sonic x shadow generations","sonic superstars","sniper elite 5","subnautica","injustice 2","ea sports fc 27","red dead redemption 2","mortal kombat 1","a way out","crash team racing nitro fueled spyro game bundle","need for speed heat","gran turismo 7","grand theft auto v","marvel s spider man miles morales ultimate edition","assassin s creed valhalla","assassin s creed mirage","assassin s creed origins","avatar frontiers of pandora","dragon ball fighterz","demon slayer kimetsu no yaiba the hinokami chronicles","demon slayer kimetsu no yaiba the hinokami chronicles 2","devil may cry 5","dragon s dogma 2","dead rising deluxe remaster","dirt rally 2 0","far cry new dawn","final fantasy vii rebirth","immortals fenyx rising","like a dragon infinite wealth","like a dragon infinite wealth ultimate edition","like a dragon pirate yakuza in hawaii","like a dragon pirate yakuza in hawaii deluxe edition","lords of the fallen","monster hunter rise sunbreak","monster hunter stories 3 twisted reflection","monster hunter wilds","monster hunter world iceborne master edition","need for speed payback","need for speed rivals complete edition","onimusha way of the sword","pragmata","prince of persia the lost crown","plants vs zombies battle for neighborville","resident evil 2","resident evil 3","resident evil 4 remake","resident evil 7 biohazard","resident evil 7 gold edition village gold edition","resident evil remake trilogy","resident evil requiem","resident evil village","sackboy a big adventure","sonic racing crossworlds","star wars outlaws","street fighter 6","a plague tale innocence","a plague tale requiem","assassin s creed black flag resynced","assassin s creed iii remastered","assassin s creed shadows","assassin s creed triple pack black flag unity syndicate","assassin s creed odyssey","assassin s creed odyssey gold edition","assassin s creed syndicate","atomic heart gold edition","back 4 blood","back 4 blood edicion ultimate","batman arkham collection","battlefield 1","battlefield 4 premium edition","battlefield v definitive edition","battlefield 2042","battlefield 6","borderlands 3","borderlands 3 ultimate edition","borderlands 4","bully canis canem edit","call of duty black ops 3 con zombis","call of duty modern warfare 4","control resonant","control ultimate edition","crash bandicoot bundle n sane trilogy ctr nitro fueled","cyberpunk 2077","days gone remastered","dead by daylight","dead space digital deluxe edition","demon s souls digital deluxe edition","diablo iv standard edition","doom eternal deluxe edition","doom the dark ages","dragon ball sparking zero","dying light essentials edition","dying light 2 stay human digital extras edition","dying light the beast","dying light the beast deluxe edition","ea star wars triple bundle","elden ring shadow of the erdtree edition","formula 1 25 pack 2026","fallout 4","far cry 4 gold edition","far cry 5","far cry primal","final fantasy vii remake","final fantasy vii remake digital deluxe edition","final fantasy xvi complete edition","forza horizon 5","forza horizon 5 edicion deluxe","god of war edicion digital deluxe","god of war ragnarok","god of war sons of sparta","grand theft auto the trilogy definitive edition","hitman world of assassination","hogwarts legacy","horizon forbidden west","indiana jones and the great circle premium edition","it takes two","kingdom come deliverance royal edition","kingdom come deliverance ii royal edition","kingdom hearts all in one package","l a noire","lego batman el legado del caballero de la noche","lego harry potter collection","lego marvel collection","lego star wars the skywalker saga","lego star wars the skywalker saga deluxe edition","lies of p overture bundle","little nightmares ii","little nightmares iii","marvel s guardians of the galaxy","marvel s spider man game of the year edition","mass effect legendary edition","metal gear solid v the definitive experience","metal gear solid master collection vol 1","metro exodus gold edition","motogp 26","naruto shippuden ultimate ninja storm legacy","naruto x boruto ultimate ninja storm connections","naruto x boruto ultimate ninja storm connections deluxe edition","nba 2k27","need for speed hot pursuit remastered","need for speed unbound","nier automata game of the yorha edition","ninja gaiden 2 black","ninja gaiden 4","nioh 3","one piece pirate warriors 4 legendary edition","persona 3 reload","plants vs zombies garden warfare 2","red dead redemption","resident evil 6","resonance a plague tale legacy","rise of the tomb raider 20 aniversario","robocop rogue city","robocop rogue city alex murphy edition","sekiro shadows die twice game of the year edition","shadow of the tomb raider definitive edition","silent hill 2","silent hill f","sonic frontiers","split fiction","star wars battlefront 2","star wars jedi fallen order deluxe edition","star wars jedi survivor deluxe edition","stellar blade edicion completa","grand theft auto vi","the last of us parte 2","mortal kombat 11 ultimate","call of duty modern warfare","uncharted coleccion legado de ladrones","ghost of tsushima director s cut","hello neighbor 2","detroit become human","uncharted the nathan drake collection","ea sports fc 26","ea sports fc 25","call of duty wwii"];
}

// Configuración general de la tienda
const STORE_CONFIG = {
    storeName: "Zona Digitalarg",
    // WhatsApp oficial (+54 9 11 2466-0453)
    whatsappNumber: "5491124660453",
    // Instagram oficial (@zona_digitalarg)
    instagramUser: "zona_digitalarg",
    currencySymbol: "$",
    deliveryTime: "15 a 30 minutos",
    // Datos oficiales para pago por transferencia
    transferAlias: "zona.digital.arg",
    transferHolder: "Bruno Maciel Santiago Fensore"
};


/**
 * ==========================================================================
 * NOVEDADES - Juegos próximos o recién lanzados destacados
 * ==========================================================================
 * Para agregar una novedad nueva, copiá un bloque y cambiá los datos.
 * Para quitar una novedad, eliminá el bloque completo entre { }.
 */
const NOVEDADES_DATA = [
    {
        "id": 1,
        "gameId": 1000,
        "title": "Grand Theft Auto VI",
        "subtitle": "Volvé a Vice City como nunca antes. Disponible en Standard Edition y Ultimate Edition para PlayStation 5.",
        "tag": "¡DESTACADO!",
        "image": "gta6-rockstar-official.jpg",
        "platforms": [
            "PS5"
        ],
        "isAvailable": true,
        "imageFit": "cover",
        "imagePosition": "center 28%"
    },
    {
        "id": 2,
        "gameId": 14,
        "title": "EA SPORTS FC 27",
        "subtitle": "La nueva era del fútbol digital. Modos renovados, gráficos next-gen y todas las ligas del mundo.",
        "tag": "¡DISPONIBLE!",
        "image": "fc 27sta.avif",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "isAvailable": true,
        "imageFit": "contain",
        "imagePosition": "center top"
    },
    {
        "id": 3,
        "gameId": 542,
        "title": "Ghost of Tsushima DIRECTOR'S CUT",
        "subtitle": "Viví la edición definitiva de Jin Sakai en PS4 y PS5 con la expansión Isla de Iki incluida.",
        "tag": "¡DISPONIBLE!",
        "image": "https://image.api.playstation.com/vulcan/ap/rnd/202106/2322/c16gs6a7lbAYzPf7ZTikbH1c.png",
        "platforms": [
            "PS4",
            "PS5"
        ],
        "isAvailable": true,
        "imageFit": "cover",
        "imagePosition": "center center"
    }
];


/**
 * ==========================================================================
 * OFERTAS DESTACADAS (SHOWCASE) - Se muestran con imágenes grandes
 * ==========================================================================
 * Para agregar una oferta al showcase, copiá un bloque y cambiá los datos.
 * Para quitar una oferta, eliminá el bloque completo entre { }.
 * La imagen debe ser ancha y de buena calidad (recomendado 1200x600 o similar).
 */
let OFERTAS_SHOWCASE_DATA = [
    {
        id: 74,
        title: "The Last of Us Parte 2",
        image: "tlou-part2.jpg",
        oldPrice: 29500,
        newPrice: 22000,
        discount: "-25%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 64,
        title: "Cyberpunk 2077",
        image: "cyberpunk-2077.jpg",
        oldPrice: 25000,
        newPrice: 19000,
        discount: "-24%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 69,
        title: "Naruto Shippuden: Ultimate Ninja Storm 4",
        image: "naruto-storm-4.jpg",
        oldPrice: 22000,
        newPrice: 16500,
        discount: "-25%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 62,
        title: "Detroit: Become Human",
        image: "detroit-become-human.jpg",
        oldPrice: 11000,
        newPrice: 7500,
        discount: "-32%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 61,
        title: "Infamous Second Son",
        image: "infamous-second-son.jpg",
        oldPrice: 11000,
        newPrice: 7500,
        discount: "-32%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 57,
        title: "DiRT Rally 2.0",
        image: "dirt-rally-2.jpg",
        oldPrice: 22000,
        newPrice: 16500,
        discount: "-25%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    },
    {
        id: 58,
        title: "Until Dawn",
        image: "until-dawn-2015.jpg",
        oldPrice: 10500,
        newPrice: 7500,
        discount: "-28%",
        tag: "OFERTA DESTACADA",
        platform: "PS4 / PS5"
    }
];

// Carga inicial de ofertas del carrusel guardadas localmente si existen
try {
    const savedShowcase = typeof localStorage !== 'undefined' ? localStorage.getItem('zd_offers_showcase') : null;
    if (savedShowcase) {
        const parsed = JSON.parse(savedShowcase);
        if (Array.isArray(parsed)) {
            OFERTAS_SHOWCASE_DATA = parsed;
        }
    }
} catch (e) {
    console.warn("No se pudieron cargar ofertas locales del carrusel:", e);
}

/**
 * ==========================================================================
 * PLANES DE PLAYSTATION PLUS (PS5 Y PS4)
 * ==========================================================================
 * Permite cambiar precios desde el Panel de Administración de forma instantánea.
 */
const DEFAULT_PS_PLUS_PLANS = {
    PS5: {
        essential: {
            name: "PlayStation Plus Essential",
            tier: "essential",
            badge: "Online & Mensuales",
            color: "#FFE500",
            icon: "fa-solid fa-bolt",
            desc: "Disfrutá del multijugador online en todos tus juegos, descargá juegos nuevos cada mes y obtené descuentos exclusivos.",
            perks: [
                "Multijugador online para todos los juegos",
                "2 a 3 juegos mensuales para descargar",
                "Descuentos exclusivos en PS Store",
                "Almacenamiento en la nube (100 GB)",
                "Packs de contenido exclusivo"
            ],
            prices: {
                1: 14000,
                3: 32000,
                6: 54000,
                12: 85000
            }
        },
        extra: {
            name: "PlayStation Plus Extra",
            tier: "extra",
            badge: "Más Recomendado",
            color: "#00D2FF",
            popular: true,
            icon: "fa-solid fa-fire",
            desc: "Todos los beneficios de Essential más un catálogo de cientos de juegos descargables de PS4 y PS5.",
            perks: [
                "Todos los beneficios de Essential",
                "Catálogo de hasta 400+ juegos PS4 y PS5",
                "Grandes éxitos y exclusivos de PlayStation",
                "Ubisoft+ Classics incluido",
                "Nuevos juegos añadidos cada mes"
            ],
            prices: {
                1: 19000,
                3: 44000,
                6: 76000,
                12: 118000
            }
        },
        deluxe: {
            name: "PlayStation Plus Deluxe",
            tier: "deluxe",
            badge: "Máxima Experiencia",
            color: "#C084FC",
            icon: "fa-solid fa-crown",
            desc: "Todo lo de Extra más catálogo de clásicos de PS1, PS2 y PSP, y pruebas exclusivas de juegos.",
            perks: [
                "Todos los beneficios de Essential y Extra",
                "Catálogo de clásicos legendarios (PS1, PS2, PSP)",
                "Pruebas de juegos de estreno por tiempo limitado",
                "Títulos remasterizados con filtros retro",
                "La suscripción más completa de PlayStation"
            ],
            prices: {
                1: 22000,
                3: 52000,
                6: 89000,
                12: 139000
            }
        }
    },
    PS4: {
        essential: {
            name: "PlayStation Plus Essential",
            tier: "essential",
            badge: "Online & Mensuales",
            color: "#FFE500",
            icon: "fa-solid fa-bolt",
            desc: "Disfrutá del multijugador online en todos tus juegos, descargá juegos nuevos cada mes y obtené descuentos exclusivos.",
            perks: [
                "Multijugador online para todos los juegos",
                "2 a 3 juegos mensuales para descargar",
                "Descuentos exclusivos en PS Store",
                "Almacenamiento en la nube (100 GB)",
                "Packs de contenido exclusivo"
            ],
            prices: {
                1: 14000,
                3: 32000,
                6: 54000,
                12: 85000
            }
        },
        extra: {
            name: "PlayStation Plus Extra",
            tier: "extra",
            badge: "Más Recomendado",
            color: "#00D2FF",
            popular: true,
            icon: "fa-solid fa-fire",
            desc: "Todos los beneficios de Essential más un inmenso catálogo de cientos de juegos descargables para tu PS4.",
            perks: [
                "Todos los beneficios de Essential",
                "Catálogo de cientos de juegos de PS4",
                "Grandes éxitos y exclusivos de PlayStation",
                "Ubisoft+ Classics incluido",
                "Nuevos juegos añadidos cada mes"
            ],
            prices: {
                1: 19000,
                3: 44000,
                6: 76000,
                12: 118000
            }
        },
        deluxe: {
            name: "PlayStation Plus Deluxe",
            tier: "deluxe",
            badge: "Máxima Experiencia",
            color: "#C084FC",
            icon: "fa-solid fa-crown",
            desc: "Todo lo de Extra más catálogo de clásicos de PS1, PS2 y PSP, y pruebas exclusivas de juegos.",
            perks: [
                "Todos los beneficios de Essential y Extra",
                "Catálogo de clásicos legendarios (PS1, PS2, PSP)",
                "Pruebas de juegos de estreno",
                "Títulos remasterizados con filtros retro",
                "La suscripción más completa de PlayStation"
            ],
            prices: {
                1: 22000,
                3: 52000,
                6: 89000,
                12: 139000
            }
        }
    }
};

let PS_PLUS_PLANS = JSON.parse(JSON.stringify(DEFAULT_PS_PLUS_PLANS));

// Carga inicial de precios guardados localmente si existen
try {
    const savedPsPlus = typeof localStorage !== 'undefined' ? localStorage.getItem('zd_ps_plus_plans') : null;
    if (savedPsPlus) {
        const parsed = JSON.parse(savedPsPlus);
        ['PS5', 'PS4'].forEach(platform => {
            if (parsed[platform]) {
                ['essential', 'extra', 'deluxe'].forEach(tier => {
                    if (parsed[platform][tier] && parsed[platform][tier].prices) {
                        PS_PLUS_PLANS[platform][tier].prices = {
                            ...PS_PLUS_PLANS[platform][tier].prices,
                            ...parsed[platform][tier].prices
                        };
                    }
                });
            }
        });
    }
} catch (e) {
    console.warn("No se pudieron cargar precios locales de PS Plus:", e);
}


/**
 * ==========================================================================
 * JUEGOS DE PS3
 * ==========================================================================
 * Para agregar un juego de PS3, copiá un bloque y cambiá los datos.
 * Para quitar un juego, eliminá el bloque completo entre { }.
 * 
 * CAMPOS:
 * - id: Número único.
 * - title: Nombre del juego.
 * - image: Ruta de la imagen (local o URL).
 * - price: Precio en pesos (poné 0 como placeholder si todavía no definiste el precio).
 * - isBundle: true si es un pack/trilogía, false si es un juego individual.
 * - bundleGames: Lista de juegos incluidos en el pack (solo si isBundle es true).
 * - description: Breve descripción del juego.
 */
let PS3_GAMES_DATA = [
    {
        id: 1,
        title: "Call of Duty: Black Ops III",
        image: "cod-bo3.jpg",
        price: 0,
        isBundle: false,
        bundleGames: [],
        description: "La tercera entrega de la saga Black Ops con campaña cooperativa, multijugador mejorado y modo Zombis."
    },
    {
        id: 2,
        title: "Call of Duty: Black Ops II",
        image: "cod-bo2.jpg",
        price: 0,
        isBundle: false,
        bundleGames: [],
        description: "Acción en la Guerra Fría y en el año 2025. Campaña con finales múltiples y multijugador competitivo."
    },
    {
        id: 3,
        title: "God of War — Trilogía Completa",
        image: "gow-trilogy-ps3.jpg",
        price: 0,
        isBundle: true,
        bundleGames: ["God of War I", "God of War II", "God of War III"],
        description: "Viví la saga completa de Kratos en su épica venganza contra los dioses del Olimpo. Los 3 juegos en un solo pack."
    },
    {
        id: 4,
        title: "Need for Speed Carbon",
        image: "nfs-carbon.jpg",
        price: 0,
        isBundle: false,
        bundleGames: [],
        description: "Carreras nocturnas, duelos en el cañón y personalización extrema de autos en la ciudad de Palmont."
    },
    {
        id: 5,
        title: "Grand Theft Auto V",
        image: "gta 5.jpg",
        price: 0,
        isBundle: false,
        bundleGames: [],
        description: "La historia de Michael, Franklin y Trevor en Los Santos. Mundo abierto, misiones y GTA Online incluido."
    }
];
