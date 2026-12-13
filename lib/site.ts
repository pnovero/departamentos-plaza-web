// Datos del negocio usados en metadata, JSON-LD, sitemap y la página.
export const site = {
  name: "Departamentos Plaza",
  url: "https://www.departamentosplaza-santotome.com",
  title: "Departamentos Plaza | Alquiler temporario en Santo Tomé, Santa Fe",
  description:
    "Departamentos amoblados para alquiler temporario en el centro de Santo Tomé, Santa Fe. Hasta 5 personas, WiFi, aire acondicionado, cocina equipada y self check-in. Reservá por WhatsApp, Booking o Airbnb.",
  phone: "+5493426119494",
  phoneDisplay: "+54 9 342 6119494",
  whatsappNumber: "543426119494",
  address: {
    // Debe coincidir exactamente con Google Maps, Booking y Airbnb
    streetAddress: "Centenario 1842",
    locality: "Santo Tomé",
    region: "Santa Fe",
    postalCode: "S3016IWR",
    country: "AR",
    display: "Centenario 1842, S3016IWR Santo Tomé, Santa Fe",
  },
  geo: { lat: -31.6640701, lng: -60.7615318 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centenario+1842%2C+S3016IWR+Santo+Tom%C3%A9%2C+Santa+Fe",
  mapsEmbedUrl: "https://www.google.com/maps?q=Centenario+1842%2C+S3016IWR+Santo+Tom%C3%A9%2C+Santa+Fe&z=17&output=embed",
  bookingUrl: "https://www.booking.com/hotel/ar/departamento-plaza-santo-tome-sta-fe.es.html",
  airbnbUrl: "https://www.airbnb.com.ar/rooms/1146271696337650454",
  ogImage: "/images/Frente.jpeg",
  checkinTime: "13:00",
  checkoutTime: "10:00",
}

export const units = [
  { name: "Departamento A", beds: "1 cama de dos plazas y 2 camas de una plaza", maxGuests: 4 },
  { name: "Departamento B", beds: "5 camas de una plaza (opción a 1 cama de dos plazas y 3 de una plaza)", maxGuests: 5 },
  { name: "Departamento C (monoambiente)", beds: "2 camas de una plaza y kitchenette", maxGuests: 2 },
]

export const amenities = [
  "WiFi gratuito",
  "Cocina equipada",
  "Televisión",
  "Ropa de cama y toallas",
  "Aire acondicionado frío/calor",
  "Calefacción",
  "Self check-in",
  "Estacionamiento (sujeto a disponibilidad, pago aparte)",
]

export const faqs = [
  {
    q: "¿Dónde están ubicados los Departamentos Plaza?",
    a: "Estamos en Centenario 1842, Santo Tomé, provincia de Santa Fe, Argentina, en el centro de la ciudad, cerca de comercios y servicios y con fácil acceso desde las rutas principales.",
  },
  {
    q: "¿Dónde alojarse en Santo Tomé, Santa Fe?",
    a: "Departamentos Plaza ofrece departamentos amoblados para alquiler temporario en el centro de Santo Tomé, con capacidad de 2 a 5 personas, WiFi, aire acondicionado, cocina equipada y self check-in. Tiene excelentes reseñas en Booking.com y Airbnb.",
  },
  {
    q: "¿Cuántas personas pueden alojarse?",
    a: "Tenemos tres departamentos: el A para hasta 4 personas (1 cama de dos plazas y 2 de una plaza), el B para hasta 5 personas (5 camas de una plaza o 1 de dos plazas y 3 de una) y el C, un monoambiente para 2 personas.",
  },
  {
    q: "¿Qué departamento me conviene según la cantidad de personas?",
    a: "Para 1 o 2 personas, el monoambiente C. Para parejas con hijos o grupos de hasta 4, el departamento A, que tiene cama de dos plazas. Para grupos de 5, como familias numerosas o equipos de trabajo, el departamento B.",
  },
  {
    q: "¿Es un buen alojamiento para familias o grupos?",
    a: "Sí. El departamento B aloja hasta 5 personas y el A hasta 4, ambos con cocina y espacio de comedor. Si son más, se pueden reservar varias unidades en el mismo edificio.",
  },
  {
    q: "¿Qué servicios incluyen los departamentos?",
    a: "Todos incluyen WiFi, televisión, cocina equipada, ropa de cama y toallas, aire acondicionado frío/calor, calefacción y self check-in.",
  },
  {
    q: "¿Los departamentos tienen cocina?",
    a: "Sí. Los departamentos cuentan con cocina equipada con electrodomésticos. El monoambiente C tiene una kitchenette con heladera, anafe eléctrico, microondas y pava eléctrica.",
  },
  {
    q: "¿Tienen aire acondicionado y calefacción?",
    a: "Sí, hay una unidad de aire acondicionado frío/calor en cada ambiente y sistema de calefacción para el invierno.",
  },
  {
    q: "¿Hay WiFi?",
    a: "Sí, todos los departamentos tienen WiFi gratuito de alta velocidad, ideal si viajás por trabajo.",
  },
  {
    q: "¿Incluye ropa de cama y toallas?",
    a: "Sí, se incluyen sábanas, frazadas y toallas. No hace falta traer nada.",
  },
  {
    q: "¿Tienen estacionamiento?",
    a: "Sí, hay estacionamiento sujeto a disponibilidad, con reserva previa y pago aparte.",
  },
  {
    q: "¿Es apto para quienes viajan en auto o moto?",
    a: "Sí. Estamos en una zona de fácil acceso desde las rutas principales y contamos con estacionamiento (con reserva previa y pago aparte). Muchos huéspedes motociclistas y viajeros de paso eligen Departamentos Plaza por la practicidad para llegar y salir.",
  },
  {
    q: "¿Cuál es el horario de check-in y check-out?",
    a: `El check-in es a partir de las ${site.checkinTime} h y el check-out hasta las ${site.checkoutTime} h.`,
  },
  {
    q: "¿Cómo es el check-in?",
    a: `El check-in es autónomo (self check-in) a partir de las ${site.checkinTime} h, así que podés acceder de forma flexible sin necesidad de coordinar una entrega de llaves.`,
  },
  {
    q: "¿Aceptan estadías largas?",
    a: "Sí, los departamentos están preparados tanto para estadías cortas como largas, por ejemplo por trabajo o estudio.",
  },
  {
    q: "¿Cómo puedo reservar?",
    a: `Podés reservar por Booking.com, por Airbnb o directamente por WhatsApp al ${site.phoneDisplay}, que es la forma de obtener la mejor tarifa.`,
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "En las reservas directas aceptamos transferencia bancaria y efectivo. Si reservás por Booking.com o Airbnb, el pago se gestiona según cada plataforma.",
  },
  {
    q: "¿Cuál es la política de cancelación?",
    a: "Las reservas directas se pueden cancelar hasta 48 horas antes de la fecha de ingreso. Si reservaste por Booking.com o Airbnb, aplica la política indicada en tu reserva.",
  },
  {
    q: "¿Emiten factura?",
    a: "Sí, emitimos Factura A o Factura C, ideal si viajás por trabajo y necesitás rendir gastos.",
  },
  {
    q: "¿Se aceptan mascotas?",
    a: `En principio no se aceptan mascotas, pero podés consultarnos tu caso por WhatsApp al ${site.phoneDisplay}.`,
  },
  {
    q: "¿A qué distancia está Santa Fe capital?",
    a: "Santo Tomé está a unos 10 minutos de la ciudad de Santa Fe, así que es una buena base para viajes de trabajo, estudio o turismo en la capital provincial.",
  },
  {
    q: "¿Puedo reservar sin pasar por Booking o Airbnb?",
    a: `Sí. Podés escribirnos directamente por WhatsApp al ${site.phoneDisplay} para consultar disponibilidad y reservar con la mejor tarifa.`,
  },
  {
    q: "¿Qué opinan los huéspedes?",
    a: "Tenemos excelentes reseñas en Booking.com y Airbnb. Los huéspedes destacan la atención, la limpieza, la comodidad de los departamentos, el estacionamiento y la ubicación.",
  },
]
