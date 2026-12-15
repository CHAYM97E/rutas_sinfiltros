
export interface Tour {
  slug: string
  title: string
  departure: string
  duration: string
  type: string
  price: number
  image: string
  mapUrl: string
  shortDescription: string
  overview: string
  highlights: string[]
  itinerary: {
    day: number
    title: string
    description: string
  }[]
  included: string[]
  notIncluded: string[]
  faq: {
    question: string
    answer: string
  }[]
  stops?: {
    name: string
    url: string
  }[]
}

export const tours: Tour[] = [
  {
    slug: "marrakech-zagora-merzouga-nomadic-5-days",
    title: "Tour por Marruecos de 5 Días: Marrakech, Zagora y Merzouga",
    departure: "Marrakech",
    duration: "5 Días",
    type: "Privado Premium",
    price: 580,
    image: "/tourpic/zagora.webp",
    mapUrl: "https://www.google.com/maps?q=Marrakech,Zagora,Merzouga,Dades+Valley,Marrakech&output=embed",
    stops: [
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
      { name: "Zagora", url: "https://www.google.com/maps?q=Zagora" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
      { name: "Valle del Dades", url: "https://www.google.com/maps?q=Dades+Valley" },
    ],
    shortDescription:
      "Descubre el sur de Marruecos en 5 días, desde el Valle del Draa hasta las dunas de Merzouga, con una auténtica experiencia nómada en el Sahara.",
    overview:
      "Este circuito privado de 5 días desde Marrakech combina kasbahs históricas, oasis, paisajes desérticos y las impresionantes dunas de Merzouga. Conoce la cultura amazigh, disfruta de una noche bajo las estrellas y descubre el Valle del Dades y las Gargantas del Todra.",
    highlights: [
      "Cruza las montañas del Alto Atlas por Tizi n'Tichka",
      "Explora el Valle del Draa y sus oasis",
      "Disfruta de una noche en un campamento en el desierto de Merzouga",
      "Conoce la cultura nómada del Sahara",
      "Visita las Gargantas del Todra y la kasbah de Ait Ben Haddou",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech - Valle del Draa - Zagora",
        description:
          "Salida desde Marrakech atravesando el Alto Atlas por el puerto de Tizi n'Tichka. Descubre los paisajes del sur y los oasis del Valle del Draa antes de llegar a Zagora. Alojamiento en un riad.",
      },
      {
        day: 2,
        title: "Zagora - Alnif - Merzouga",
        description:
          "Viaja por paisajes áridos y pueblos tradicionales hasta Merzouga. Al atardecer, disfruta de una ruta en dromedario por las dunas de Erg Chebbi y pasa la noche en un campamento del Sahara.",
      },
      {
        day: 3,
        title: "Experiencia nómada en Merzouga",
        description:
          "Dedica el día a descubrir la cultura local, conocer las tradiciones nómadas y explorar los alrededores del desierto. Segunda noche en un campamento o alojamiento en Merzouga, según la reserva.",
      },
      {
        day: 4,
        title: "Merzouga - Gargantas del Todra - Valle del Dades",
        description:
          "Visita el mercado tradicional de Rissani y continúa hacia las espectaculares Gargantas del Todra. Disfruta de los paisajes del sur antes de llegar al Valle del Dades.",
      },
      {
        day: 5,
        title: "Valle del Dades - Ait Ben Haddou - Marrakech",
        description:
          "Regresa hacia Marrakech pasando por Ouarzazate y la histórica kasbah de Ait Ben Haddou. Cruza de nuevo el Alto Atlas hasta llegar a Marrakech.",
      },
    ],
    included: [
      "Vehículo privado 4x4 con aire acondicionado",
      "Conductor profesional",
      "4 noches de alojamiento",
      "Desayunos y cenas según el alojamiento reservado",
      "Paseo en dromedario",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Propinas",
      "Gastos personales",
    ],
    faq: [
      {
        question: "¿Qué incluye este tour por Marruecos?",
        answer:
          "Incluye transporte privado, alojamiento, comidas especificadas en la reserva y paseo en dromedario. Consulta las condiciones antes de confirmar.",
      },
      {
        question: "¿Se puede personalizar la ruta?",
        answer:
          "Sí, podemos adaptar el recorrido, los alojamientos y algunas paradas según tus preferencias y disponibilidad.",
      },
    ],
  },
  {
    slug: "marrakech-to-fes-via-merzouga-3-days",
    title: "Tour de Marrakech a Fez en 3 Días por el Desierto de Merzouga",
    departure: "Marrakech",
    duration: "3 Días",
    type: "Privado",
    price: 360,
    image: "/tourpic/merzouga.webp",
    mapUrl:
      "https://www.google.com/maps?q=Marrakech,Tizi%20n%27Tichka,Ait%20Ben%20Haddou,Ouarzazate,Dades%20Valley,Todra%20Gorge,Merzouga,Ziz%20Valley,Midelt,Azrou,Ifrane,Fes&output=embed",
    stops: [
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
      { name: "Ait Ben Haddou", url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
      { name: "Valle del Dades", url: "https://www.google.com/maps?q=Dades+Valley" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
      { name: "Fez", url: "https://www.google.com/maps?q=Fez" },
    ],
    shortDescription:
      "Viaja de Marrakech a Fez en 3 días atravesando el Alto Atlas, las kasbahs históricas y las dunas del Sahara en Merzouga.",
    overview:
      "Este tour privado de Marrakech a Fez combina los paisajes del Alto Atlas, la kasbah de Ait Ben Haddou, los valles del sur y el desierto de Erg Chebbi. Termina en Fez después de recorrer el Valle del Ziz y las montañas del Medio Atlas.",
    highlights: [
      "Cruza el puerto de montaña Tizi n'Tichka",
      "Visita la kasbah de Ait Ben Haddou",
      "Descubre el Valle del Dades y las Gargantas del Todra",
      "Disfruta de las dunas de Erg Chebbi en Merzouga",
      "Termina el recorrido en la ciudad imperial de Fez",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech - Ait Ben Haddou - Valle del Dades",
        description:
          "Salida temprano desde Marrakech, cruce del Alto Atlas y visita a la kasbah de Ait Ben Haddou. Continuación hacia Ouarzazate y el Valle del Dades.",
      },
      {
        day: 2,
        title: "Valle del Dades - Gargantas del Todra - Merzouga",
        description:
          "Explora las Gargantas del Todra y continúa hacia Merzouga. Disfruta de las dunas de Erg Chebbi, un paseo en dromedario al atardecer y una noche en el campamento.",
      },
      {
        day: 3,
        title: "Merzouga - Valle del Ziz - Fez",
        description:
          "Contempla el amanecer en el desierto y viaja hacia Fez pasando por el Valle del Ziz, Midelt, los bosques de cedros de Azrou e Ifrane.",
      },
    ],
    included: [
      "Transporte privado con aire acondicionado",
      "2 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
      "Cena en el campamento del desierto",
      "Paseo en dromedario",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Propinas",
      "Gastos personales",
    ],
    faq: [
      {
        question: "¿El tour termina en Fez?",
        answer:
          "Sí, el recorrido comienza en Marrakech y termina en Fez.",
      },
      {
        question: "¿Es posible reservar un tour privado?",
        answer:
          "Sí, el recorrido se organiza en privado y puede adaptarse según la disponibilidad y tus preferencias.",
      },
    ],
  },
  {
    slug: "marrakech-to-mhamid-el-ghizlane-4-days",
    title: "Tour de Marrakech a M'Hamid en 4 Días: Desierto del Sahara",
    departure: "Marrakech",
    duration: "4 Días",
    type: "Privado",
    price: 450,
    image: "/tourpic/mhamid.webp",
    mapUrl:
      "https://www.google.com/maps?q=Marrakech,Tizi%20n%27Tichka,Ait%20Ben%20Haddou,Ouarzazate,Agdz,Zagora,M%27Hamid%20El%20Ghizlane&output=embed",
    stops: [
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
      { name: "Ait Ben Haddou", url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
      { name: "Ouarzazate", url: "https://www.google.com/maps?q=Ouarzazate" },
      { name: "Zagora", url: "https://www.google.com/maps?q=Zagora" },
      { name: "M'Hamid El Ghizlane", url: "https://www.google.com/maps?q=M'Hamid+El+Ghizlane" },
    ],
    shortDescription:
      "Descubre el sur de Marruecos en una ruta de 4 días desde Marrakech hasta M'Hamid El Ghizlane, puerta de entrada a las dunas del Sahara.",
    overview:
      "Este circuito privado atraviesa el Alto Atlas, la kasbah de Ait Ben Haddou y los oasis del Valle del Draa hasta llegar a M'Hamid El Ghizlane. Disfruta de los paisajes del desierto y descubre una región alejada de las rutas más concurridas.",
    highlights: [
      "Cruza las montañas del Alto Atlas",
      "Visita la kasbah de Ait Ben Haddou",
      "Recorre los oasis del Valle del Draa",
      "Descubre el entorno desértico de M'Hamid",
      "Disfruta de una noche en un campamento del desierto",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech - Ait Ben Haddou - Ouarzazate",
        description:
          "Salida desde Marrakech atravesando el Alto Atlas. Visita a la kasbah de Ait Ben Haddou y continuación hacia Ouarzazate.",
      },
      {
        day: 2,
        title: "Ouarzazate - Valle del Draa - M'Hamid",
        description:
          "Recorre el Valle del Draa, sus palmerales y pueblos tradicionales pasando por Zagora hasta llegar a M'Hamid El Ghizlane.",
      },
      {
        day: 3,
        title: "Exploración del desierto de M'Hamid",
        description:
          "Disfruta del entorno desértico, descubre las dunas y conoce las tradiciones locales. Las actividades concretas dependen del programa reservado.",
      },
      {
        day: 4,
        title: "M'Hamid - Valle del Draa - Marrakech",
        description:
          "Regreso hacia Marrakech atravesando los paisajes del Valle del Draa y el Alto Atlas.",
      },
    ],
    included: [
      "Transporte privado con aire acondicionado",
      "Conductor profesional",
      "3 noches de alojamiento",
      "Desayunos y cenas según el alojamiento reservado",
      "Paseo en dromedario si está confirmado en la reserva",
    ],
    notIncluded: [
      "Almuerzos",
      "Bebidas",
      "Entradas a monumentos",
      "Gastos personales",
    ],
    faq: [
      {
        question: "¿Qué diferencia hay entre Merzouga y M'Hamid?",
        answer:
          "Merzouga es conocida por las grandes dunas de Erg Chebbi. M'Hamid ofrece acceso a zonas más remotas del desierto, con paisajes y experiencias diferentes.",
      },
      {
        question: "¿El tour es privado?",
        answer:
          "Sí, el recorrido está planteado como un tour privado desde Marrakech.",
      },
    ],
  },
  {
    slug: "LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS",
    title: "Circuito por la Costa Atlántica de Marruecos en 6 Días",
    departure: "Marrakech",
    duration: "6 Días / 5 Noches",
    type: "Privado",
    price: 799,
    image: "/tourpic/costaatlantica.webp",
    mapUrl:
      "https://www.google.com/maps?q=Marrakech,Essaouira,Imsouane,Taghazout,Agadir&output=embed",
    stops: [
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
      { name: "Essaouira", url: "https://www.google.com/maps?q=Essaouira" },
      { name: "Imsouane", url: "https://www.google.com/maps?q=Imsouane" },
      { name: "Taghazout", url: "https://www.google.com/maps?q=Taghazout" },
      { name: "Agadir", url: "https://www.google.com/maps?q=Agadir" },
    ],
    shortDescription:
      "Explora la costa atlántica de Marruecos en 6 días: Marrakech, Essaouira, Imsouane, Taghazout y Agadir.",
    overview:
      "Este circuito privado combina la cultura de Marrakech con las medinas históricas, los pueblos pesqueros y las playas del Atlántico. Descubre Essaouira, disfruta del ambiente costero de Imsouane y Taghazout y termina el viaje en Agadir.",
    highlights: [
      "Descubre los monumentos y zocos de Marrakech",
      "Explora la medina y el puerto de Essaouira",
      "Disfruta de las playas de Imsouane",
      "Conoce el ambiente surfista de Taghazout",
      "Termina el circuito en Agadir",
    ],
    itinerary: [
      {
        day: 1,
        title: "Llegada a Marrakech",
        description:
          "Traslado al alojamiento y tiempo para descubrir la plaza Jemaa el-Fna, los zocos y los monumentos de Marrakech, según el horario de llegada.",
      },
      {
        day: 2,
        title: "Marrakech - Essaouira",
        description:
          "Viaje hacia la costa atlántica. Explora la medina histórica de Essaouira, el puerto pesquero y las murallas de la ciudad.",
      },
      {
        day: 3,
        title: "Essaouira - Imsouane",
        description:
          "Continúa por la costa hasta Imsouane, un pueblo conocido por sus playas y sus olas. Tiempo libre para disfrutar del entorno.",
      },
      {
        day: 4,
        title: "Imsouane - Taghazout",
        description:
          "Salida hacia Taghazout, un pueblo costero famoso por su ambiente relajado y la cultura del surf.",
      },
      {
        day: 5,
        title: "Taghazout - Agadir",
        description:
          "Traslado a Agadir y tiempo libre para descubrir la playa, el paseo marítimo y los mercados de la ciudad.",
      },
      {
        day: 6,
        title: "Agadir - Aeropuerto",
        description:
          "Traslado al aeropuerto de Agadir según el horario de salida del vuelo. Fin del circuito.",
      },
    ],
    included: [
      "Traslados al aeropuerto según el programa",
      "Vehículo privado con aire acondicionado",
      "Conductor profesional",
      "Guía local en Marrakech si está confirmado",
      "5 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
    ],
    notIncluded: [
      "Vuelos internacionales",
      "Almuerzos y cenas no especificados",
      "Bebidas",
      "Actividades opcionales",
      "Seguro de viaje",
    ],
    faq: [
      {
        question: "¿Dónde termina este circuito por Marruecos?",
        answer:
          "El itinerario termina en Agadir, con traslado al aeropuerto según el programa reservado.",
      },
      {
        question: "¿Se puede personalizar la ruta?",
        answer:
          "Sí, es posible adaptar el recorrido y los alojamientos según tus preferencias y disponibilidad.",
      },
    ],
  },
  {
    slug: "fes-to-marrakech-via-sahara-3-days",
    title: "Tour de Fez a Marrakech en 3 Días por el Desierto del Sahara",
    departure: "Fez",
    duration: "3 Días",
    type: "Privado",
    price: 319,
    image: "/tourpic/fes.webp",
    mapUrl:
      "https://www.google.com/maps?q=Fes,Ifrane,Azrou,Midelt,Ziz%20Valley,Merzouga,Todra%20Gorge,Dades%20Valley,Ouarzazate,Ait%20Ben%20Haddou,Tizi%20n%27Tichka,Marrakech&output=embed",
    stops: [
      { name: "Fez", url: "https://www.google.com/maps?q=Fez" },
      { name: "Ifrane", url: "https://www.google.com/maps?q=Ifrane" },
      { name: "Azrou", url: "https://www.google.com/maps?q=Azrou" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
      { name: "Valle del Dades", url: "https://www.google.com/maps?q=Dades+Valley" },
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
    ],
    shortDescription:
      "Viaja de Fez a Marrakech en 3 días por el Medio Atlas, el desierto de Merzouga y las kasbahs históricas del sur de Marruecos.",
    overview:
      "Este tour privado conecta Fez y Marrakech atravesando los bosques de cedros del Medio Atlas, el Valle del Ziz y las dunas de Erg Chebbi. Descubre el desierto del Sahara, las Gargantas del Todra y el Valle del Dades antes de regresar a Marrakech.",
    highlights: [
      "Descubre Ifrane y los bosques de cedros de Azrou",
      "Admira los paisajes del Valle del Ziz",
      "Disfruta de las dunas de Merzouga",
      "Paseo en dromedario y noche en el desierto, según reserva",
      "Visita las Gargantas del Todra y la kasbah de Ait Ben Haddou",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fez - Ifrane - Valle del Ziz - Merzouga",
        description:
          "Salida desde Fez atravesando el Medio Atlas. Parada en Ifrane y los bosques de cedros de Azrou. Continuación por el Valle del Ziz hasta llegar a Merzouga.",
      },
      {
        day: 2,
        title: "Merzouga - Gargantas del Todra - Valle del Dades",
        description:
          "Disfruta del amanecer en el Sahara y continúa hacia Rissani y las Gargantas del Todra. Recorre los paisajes del sur hasta llegar al Valle del Dades.",
      },
      {
        day: 3,
        title: "Valle del Dades - Ait Ben Haddou - Marrakech",
        description:
          "Viaja por el Valle de las Rosas y Ouarzazate, visita la kasbah de Ait Ben Haddou y cruza el puerto de Tizi n'Tichka hasta Marrakech.",
      },
    ],
    included: [
      "Transporte privado con aire acondicionado",
      "2 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
      "Cena en el campamento si está incluida en la reserva",
      "Paseo en dromedario si está incluido en la reserva",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Propinas",
      "Gastos personales",
    ],
    faq: [
      {
        question: "¿Dónde comienza y termina el tour?",
        answer:
          "El recorrido comienza en Fez y termina en Marrakech.",
      },
      {
        question: "¿Qué vehículo se utiliza?",
        answer:
          "El transporte se organiza en vehículo privado con aire acondicionado, según el tamaño del grupo y la reserva.",
      },
    ],
  },
  {
    slug: "casablanca-a-desierto-4-dias",
    title: "Tour de Casablanca al Desierto de Merzouga en 4 Días",
    departure: "Casablanca",
    duration: "4 Días",
    type: "Privado",
    price: 499,
    image: "/tourpic/casablanca.webp",
    mapUrl:
      "https://www.google.com/maps/dir/Casablanca/Marrakech/Tizi+n'Tichka/Ait+Ben+Haddou/Ouarzazate/Dades+Valley/Todra+Gorge/Merzouga",
    stops: [
      { name: "Casablanca", url: "https://www.google.com/maps?q=Casablanca" },
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
      { name: "Ait Ben Haddou", url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
      { name: "Valle del Dades", url: "https://www.google.com/maps?q=Dades+Valley" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
    ],
    shortDescription:
      "Descubre Marruecos en 4 días desde Casablanca hasta las dunas de Merzouga, pasando por Marrakech y las montañas del Atlas.",
    overview:
      "Este circuito privado conecta Casablanca con el desierto del Sahara. Descubre Marrakech, cruza el Alto Atlas, visita la kasbah de Ait Ben Haddou y recorre el Valle del Dades y las Gargantas del Todra antes de llegar a Merzouga.",
    highlights: [
      "Visita la Mezquita Hassan II en Casablanca",
      "Descubre Marrakech y su medina",
      "Cruza las montañas del Alto Atlas",
      "Explora las kasbahs históricas del sur",
      "Disfruta de las dunas de Merzouga",
    ],
    itinerary: [
      {
        day: 1,
        title: "Casablanca - Marrakech",
        description:
          "Comienza el recorrido en Casablanca. Visita la Mezquita Hassan II si el horario lo permite y continúa hacia Marrakech.",
      },
      {
        day: 2,
        title: "Marrakech - Ait Ben Haddou - Valle del Dades",
        description:
          "Cruza el puerto de Tizi n'Tichka, visita la kasbah de Ait Ben Haddou y continúa hacia el Valle del Dades.",
      },
      {
        day: 3,
        title: "Valle del Dades - Gargantas del Todra - Merzouga",
        description:
          "Descubre las Gargantas del Todra y los pueblos tradicionales del sur. Llega a Merzouga para disfrutar de las dunas y de las actividades incluidas en tu reserva.",
      },
      {
        day: 4,
        title: "Merzouga - Regreso a Casablanca",
        description:
          "Disfruta del amanecer en el desierto y comienza el viaje de regreso a Casablanca. Ten en cuenta que se trata de un trayecto largo por carretera.",
      },
    ],
    included: [
      "Vehículo privado con aire acondicionado",
      "3 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
      "Cena en el campamento si está incluida",
      "Paseo en dromedario si está incluido",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Propinas",
      "Gastos personales",
      "Seguro de viaje",
    ],
    faq: [
      {
        question: "¿Se puede ampliar este circuito por Marruecos?",
        answer:
          "Sí, puedes solicitar días adicionales para visitar Fez, Chefchaouen o pasar más tiempo en el desierto.",
      },
      {
        question: "¿El precio es por persona?",
        answer:
          "El precio mostrado debe confirmarse según el número de viajeros, las fechas y el alojamiento elegido.",
      },
    ],
  },
  {
    slug: "15-day-maroc-tour",
    title: "Circuito por Marruecos en 15 Días: Ciudades Imperiales y Desierto",
    departure: "Casablanca",
    duration: "15 Días",
    type: "Privado",
    price: 2999,
    image: "/tourpic/morocco15days.webp",
    mapUrl:
      "https://www.google.com/maps?q=Casablanca,Rabat,Fes,Chefchaouen,Tanger,Meknes,Merzouga,Ouarzazate,Marrakech&output=embed",
    stops: [
      { name: "Casablanca", url: "https://www.google.com/maps?q=Casablanca" },
      { name: "Rabat", url: "https://www.google.com/maps?q=Rabat" },
      { name: "Fez", url: "https://www.google.com/maps?q=Fez" },
      { name: "Chefchaouen", url: "https://www.google.com/maps?q=Chefchaouen" },
      { name: "Tánger", url: "https://www.google.com/maps?q=Tangier" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
    ],
    shortDescription:
      "Explora Marruecos en 15 días con un circuito privado por Casablanca, Rabat, Fez, Chefchaouen, el Sahara y Marrakech.",
    overview:
      "Descubre los principales destinos de Marruecos en un circuito de 15 días. Combina ciudades imperiales, pueblos del norte, las dunas de Merzouga, paisajes del Atlas y la costa atlántica en una ruta privada desde Casablanca.",
    highlights: [
      "Descubre Casablanca y Rabat",
      "Explora la medina histórica de Fez",
      "Visita la ciudad azul de Chefchaouen y Tánger",
      "Disfruta del desierto de Merzouga",
      "Recorre las kasbahs del sur y la ciudad de Marrakech",
      "Descubre la costa atlántica de Essaouira y Agadir",
    ],
    itinerary: [
      {
        day: 1,
        title: "Llegada a Casablanca",
        description:
          "Llegada a Casablanca, traslado al alojamiento y visita a la Mezquita Hassan II según el horario disponible.",
      },
      {
        day: 2,
        title: "Casablanca - Rabat - Fez",
        description:
          "Viaja hacia Rabat para descubrir sus monumentos históricos y continúa hasta Fez.",
      },
      {
        day: 3,
        title: "Visita de Fez",
        description:
          "Explora la medina de Fez, sus zocos, madrasas y barrios históricos con guía local si está incluido en la reserva.",
      },
      {
        day: 4,
        title: "Fez - Chefchaouen",
        description:
          "Viaja hacia Chefchaouen, la famosa ciudad azul del Rif. Disfruta de tiempo libre para recorrer sus calles.",
      },
      {
        day: 5,
        title: "Chefchaouen - Tánger",
        description:
          "Continúa hacia Tánger y descubre la medina, el puerto y los principales lugares de interés de la ciudad.",
      },
      {
        day: 6,
        title: "Tánger - Meknes - Fez",
        description:
          "Regresa hacia el interior de Marruecos. La visita a Meknes y Volubilis debe ajustarse al tiempo disponible y a la ruta acordada.",
      },
      {
        day: 7,
        title: "Fez - Midelt - Merzouga",
        description:
          "Cruza el Medio Atlas y disfruta de los paisajes del Valle del Ziz antes de llegar a Merzouga.",
      },
      {
        day: 8,
        title: "Desierto de Merzouga",
        description:
          "Descubre las dunas de Erg Chebbi, conoce los alrededores del desierto y disfruta de las actividades confirmadas en tu reserva.",
      },
      {
        day: 9,
        title: "Merzouga - Valle del Dades",
        description:
          "Salida hacia el Valle del Dades pasando por las Gargantas del Todra y los paisajes del sur.",
      },
      {
        day: 10,
        title: "Valle del Dades - Ouarzazate - Marrakech",
        description:
          "Visita la kasbah de Ait Ben Haddou y continúa hacia Marrakech cruzando el Alto Atlas.",
      },
      {
        day: 11,
        title: "Descubre Marrakech",
        description:
          "Dedica el día a explorar la medina, los zocos, los palacios y los jardines de Marrakech.",
      },
      {
        day: 12,
        title: "Marrakech - Essaouira",
        description:
          "Viaja a la costa atlántica para descubrir la medina histórica, el puerto y las murallas de Essaouira.",
      },
      {
        day: 13,
        title: "Essaouira - Agadir",
        description:
          "Continúa hacia Agadir por la costa atlántica. Disfruta del paisaje y del ambiente costero.",
      },
      {
        day: 14,
        title: "Descubre Agadir",
        description:
          "Día libre para disfrutar de la playa, el paseo marítimo y los mercados de Agadir.",
      },
      {
        day: 15,
        title: "Agadir - Casablanca",
        description:
          "Regreso por carretera a Casablanca y traslado de salida según el horario acordado. El trayecto requiere planificación previa.",
      },
    ],
    included: [
      "Vehículo privado con aire acondicionado",
      "14 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
      "Cena en el campamento si está incluida",
      "Paseo en dromedario si está incluido",
      "Guía local cuando se especifique en la reserva",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos no especificados",
      "Propinas",
      "Gastos personales",
      "Seguro de viaje",
    ],
    faq: [
      {
        question: "¿Se puede personalizar el circuito de 15 días?",
        answer:
          "Sí, el itinerario puede adaptarse a tus intereses, fechas de viaje y destinos preferidos.",
      },
      {
        question: "¿El circuito incluye alojamiento?",
        answer:
          "El programa contempla 14 noches de alojamiento. Los establecimientos concretos deben confirmarse antes de reservar.",
      },
    ],
  },
  {
    slug: "tanger-a-marrakech-via-merzouga-5-dias",
    title: "Tour de Tánger a Marrakech en 5 Días por Chefchaouen y Merzouga",
    departure: "Tánger",
    duration: "5 Días",
    type: "Privado",
    price: 699,
    image: "/tourpic/tangier.webp",
    mapUrl:
      "https://www.google.com/maps/dir/Tanger/Chefchaouen/Fes/Ifrane/Azrou/Midelt/Ziz+Valley/Merzouga/Todra+Gorge/Dades+Valley/Ouarzazate/Ait+Ben+Haddou/Tizi+n'Tichka/Marrakech",
    stops: [
      { name: "Tánger", url: "https://www.google.com/maps?q=Tanger" },
      { name: "Chefchaouen", url: "https://www.google.com/maps?q=Chefchaouen" },
      { name: "Fez", url: "https://www.google.com/maps?q=Fez" },
      { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
      { name: "Valle del Dades", url: "https://www.google.com/maps?q=Dades+Valley" },
      { name: "Marrakech", url: "https://www.google.com/maps?q=Marrakech" },
    ],
    shortDescription:
      "Viaja de Tánger a Marrakech en 5 días y descubre Chefchaouen, Fez, el desierto de Merzouga y las kasbahs del sur de Marruecos.",
    overview:
      "Este circuito privado atraviesa Marruecos de norte a sur. Descubre la ciudad azul de Chefchaouen, la histórica medina de Fez, los paisajes del Medio Atlas y las dunas de Merzouga antes de continuar hacia Marrakech.",
    highlights: [
      "Explora Chefchaouen, la ciudad azul",
      "Descubre la medina histórica de Fez",
      "Cruza el Medio Atlas y el Valle del Ziz",
      "Disfruta de las dunas de Merzouga",
      "Visita las Gargantas del Todra y la kasbah de Ait Ben Haddou",
    ],
    itinerary: [
      {
        day: 1,
        title: "Tánger - Chefchaouen",
        description:
          "Salida desde Tánger hacia las montañas del Rif. Llegada a Chefchaouen y tiempo libre para descubrir sus calles azules.",
      },
      {
        day: 2,
        title: "Chefchaouen - Fez",
        description:
          "Salida hacia Fez y visita de la ciudad según el tiempo disponible. La visita guiada debe confirmarse con la reserva.",
      },
      {
        day: 3,
        title: "Fez - Medio Atlas - Merzouga",
        description:
          "Viaja hacia el sur atravesando el Medio Atlas, con paradas en Ifrane y Azrou, y continúa por el Valle del Ziz hasta Merzouga.",
      },
      {
        day: 4,
        title: "Merzouga - Gargantas del Todra - Valle del Dades",
        description:
          "Disfruta del amanecer en el desierto y continúa hacia las Gargantas del Todra y el Valle del Dades.",
      },
      {
        day: 5,
        title: "Valle del Dades - Ait Ben Haddou - Marrakech",
        description:
          "Visita Ouarzazate y la kasbah de Ait Ben Haddou antes de cruzar el Alto Atlas y llegar a Marrakech.",
      },
    ],
    included: [
      "Vehículo privado con aire acondicionado",
      "4 noches de alojamiento",
      "Desayunos según el alojamiento reservado",
      "Cena en el campamento si está incluida",
      "Paseo en dromedario si está incluido",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Propinas",
      "Seguro de viaje",
    ],
    faq: [
      {
        question: "¿Dónde termina el tour?",
        answer:
          "El recorrido comienza en Tánger y termina en Marrakech.",
      },
      {
        question: "¿Se puede hacer la ruta en sentido inverso?",
        answer:
          "Sí, puedes solicitar una ruta desde Marrakech hasta Tánger, sujeta a disponibilidad y confirmación del itinerario.",
      },
    ],
  },
  {
    slug: "ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca",
    title: "De Ouarzazate a Casablanca vía Desierto y Norte",
    departure: "Ouarzazate",
    duration: "6 Días",
    type: "Privado Premium",
    price: 0,
    image: "/tourpic/ouarzazate.webp",
    mapUrl: "https://www.google.com/maps/dir/Ouarzazate/Merzouga/Fes/Chefchaouen/Rabat/Casablanca",
    shortDescription: "Ruta privada por el desierto de Merzouga, Fez, Chefchaouen, Rabat y Casablanca.",
    overview: "Descubre el sur y el norte de Marruecos en una ruta privada desde Ouarzazate hasta Casablanca.",
    highlights: [
      "Explora las dunas de Merzouga",
      "Descubre la medina histórica de Fez",
      "Pasea por las calles azules de Chefchaouen",
      "Visita Rabat y termina en Casablanca"
    ],
    itinerary: [
      { day: 1, title: "Ouarzazate - Gargantas del Todra - Merzouga", description: "Viaje hacia el desierto con paradas panorámicas en ruta." },
      { day: 2, title: "Merzouga - Experiencia en el Sahara", description: "Descubre las dunas y disfruta de la experiencia del desierto." },
      { day: 3, title: "Merzouga - Valle del Ziz - Fez", description: "Cruza el Valle del Ziz y el Medio Atlas rumbo a Fez." },
      { day: 4, title: "Fez - Visita de la ciudad", description: "Día para descubrir la medina y los lugares históricos de Fez." },
      { day: 5, title: "Fez - Chefchaouen - Rabat", description: "Continúa hacia Chefchaouen y después hacia Rabat." },
      { day: 6, title: "Rabat - Casablanca", description: "Descubre Rabat y termina el recorrido en Casablanca." }
    ],
    included: [
      "Transporte privado con aire acondicionado",
      "Alojamiento según la reserva",
      "Actividades confirmadas en el itinerario"
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Gastos personales",
      "Servicios no especificados"
    ],
    faq: [
      { question: "¿Dónde comienza y termina el tour?", answer: "Comienza en Ouarzazate y termina en Casablanca." },
      { question: "¿Se puede personalizar la ruta?", answer: "Sí, los detalles se pueden confirmar al realizar la reserva." }
    ]
  },
    {
    slug: "fes-desierto-dades-marrakech-5-days",
    title: "Tour de Fez a Marrakech en 5 Días por el Desierto",
    departure: "Fez",
    duration: "5 Días",
    type: "Privado",
    price: 599,
    image: "/tourpic/fes1.webp",
    mapUrl:
      "https://www.google.com/maps/dir/Fes/Merzouga/Dades+Valley/Marrakech",
    shortDescription:
      "Descubre Fez, el desierto de Merzouga, el Valle del Dades y Marrakech en una ruta de 5 días.",
    overview:
      "Un recorrido privado por las ciudades históricas, las dunas del Sahara y los paisajes del sur de Marruecos.",
    highlights: [
      "Explora la medina de Fez",
      "Descubre el desierto de Merzouga",
      "Visita las Gargantas del Todra",
      "Admira el Valle del Dades",
      "Termina el viaje en Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fez - Ifrane - Midelt",
        description: "Viaja por el Medio Atlas y descubre sus paisajes.",
      },
      {
        day: 2,
        title: "Midelt - Merzouga",
        description: "Continúa por el Valle del Ziz hasta el desierto.",
      },
      {
        day: 3,
        title: "Merzouga - Gargantas del Todra - Valle del Dades",
        description: "Descubre las dunas y las impresionantes gargantas.",
      },
      {
        day: 4,
        title: "Valle del Dades - Ouarzazate",
        description: "Explora los paisajes y las kasbahs del sur.",
      },
      {
        day: 5,
        title: "Ouarzazate - Ait Ben Haddou - Marrakech",
        description: "Visita Ait Ben Haddou y termina en Marrakech.",
      },
    ],
    included: [
      "Transporte privado con aire acondicionado",
      "Alojamiento según la reserva",
      "Comidas especificadas en la reserva",
    ],
    notIncluded: [
      "Almuerzos y bebidas",
      "Entradas a monumentos",
      "Gastos personales",
    ],
    faq: [
      {
        question: "¿Dónde termina el tour?",
        answer: "El recorrido comienza en Fez y termina en Marrakech.",
      },
      {
        question: "¿Se puede personalizar la ruta?",
        answer: "Sí, según tus preferencias y disponibilidad.",
      },
    ],
  },
  {
  slug: "fes-merzouga-zagora-mhamid-agadir-5-days",
  title: "Tour por Marruecos de 5 Días: Fez, Merzouga, Zagora, M’Hamid y Agadir",
  departure: "Fez",
  duration: "5 Días",
  type: "Privado",
  price: 0, // Cambia este precio por el precio الحقيقي
  image: "/tourpic/agadir.webp",
  mapUrl:
    "https://www.google.com/maps/dir/Fez/Ifrane/Azrou/Midelt/Merzouga/Rissani/Alnif/Zagora/Tamegroute/M'Hamid+El+Ghizlane/Erg+Chigaga/Foum+Zguid/Tata/Taroudant/Agadir",
  stops: [
    { name: "Fez", url: "https://www.google.com/maps?q=Fez" },
    { name: "Ifrane", url: "https://www.google.com/maps?q=Ifrane" },
    { name: "Azrou", url: "https://www.google.com/maps?q=Azrou" },
    { name: "Midelt", url: "https://www.google.com/maps?q=Midelt" },
    { name: "Merzouga", url: "https://www.google.com/maps?q=Merzouga" },
    { name: "Rissani", url: "https://www.google.com/maps?q=Rissani" },
    { name: "Alnif", url: "https://www.google.com/maps?q=Alnif" },
    { name: "Zagora", url: "https://www.google.com/maps?q=Zagora" },
    { name: "Tamegroute", url: "https://www.google.com/maps?q=Tamegroute" },
    { name: "M’Hamid El Ghizlane", url: "https://www.google.com/maps?q=Mhamid+El+Ghizlane" },
    { name: "Erg Chigaga", url: "https://www.google.com/maps?q=Erg+Chigaga" },
    { name: "Foum Zguid", url: "https://www.google.com/maps?q=Foum+Zguid" },
    { name: "Tata", url: "https://www.google.com/maps?q=Tata+Morocco" },
    { name: "Taroudant", url: "https://www.google.com/maps?q=Taroudant" },
    { name: "Agadir", url: "https://www.google.com/maps?q=Agadir" },
  ],
  shortDescription:
    "Descubre Marruecos en 5 días desde Fez hasta Agadir, atravesando el desierto de Merzouga, los paisajes de Zagora y M’Hamid y las dunas de Erg Chigaga.",
  overview:
    "Este circuito privado de 5 días conecta Fez con Agadir a través de algunos de los paisajes más espectaculares del sur de Marruecos. Descubre Ifrane y los bosques de cedros de Azrou, cruza el valle del Ziz y disfruta del Sahara en Merzouga. Continúa hacia Zagora y M’Hamid, explora la región de Erg Chigaga y termina el viaje en Agadir pasando por Tata y Taroudant.",
  highlights: [
    "Descubre la ciudad imperial de Fez",
    "Visita Ifrane y los bosques de cedros de Azrou",
    "Disfruta de una noche en el desierto de Merzouga",
    "Explora Zagora y el pueblo histórico de Tamegroute",
    "Descubre M’Hamid y las dunas de Erg Chigaga",
    "Atraviesa los paisajes del sur hasta llegar a Agadir",
  ],
  itinerary: [
    {
      day: 1,
      title: "Fez - Ifrane - Azrou - Midelt - Merzouga",
      description:
        "Salida desde Fez hacia el sur de Marruecos. Descubre Ifrane, conocida por su arquitectura y sus paisajes, y continúa por los bosques de cedros de Azrou. Cruza Midelt y el valle del Ziz hasta llegar a Merzouga. Disfruta de las dunas del Sahara y pasa la noche en un campamento en el desierto.",
    },
    {
      day: 2,
      title: "Merzouga - Rissani - Alnif - Zagora",
      description:
        "Disfruta del amanecer en el desierto y continúa hacia Rissani, conocida por su mercado tradicional. Atraviesa los paisajes desérticos de Alnif y los pueblos del valle del Draa hasta llegar a Zagora, donde pasarás la noche.",
    },
    {
      day: 3,
      title: "Zagora - Tamegroute - M’Hamid El Ghizlane",
      description:
        "Explora la región de Zagora y visita Tamegroute, conocida por su cerámica tradicional y su patrimonio histórico. Continúa hacia M’Hamid El Ghizlane, una de las puertas de entrada al desierto del Sahara, donde disfrutarás de una noche en el entorno del desierto.",
    },
    {
      day: 4,
      title: "M’Hamid - Erg Chigaga - Foum Zguid - Tata",
      description:
        "Aventura por las pistas del desierto hacia las impresionantes dunas de Erg Chigaga, una de las zonas más salvajes del Sahara marroquí. Continúa en dirección a Foum Zguid y Tata, atravesando paisajes desérticos y oasis. Alojamiento en Tata o sus alrededores.",
    },
    {
      day: 5,
      title: "Tata - Taroudant - Agadir",
      description:
        "Después del desayuno, salida hacia Taroudant, conocida por sus murallas históricas y su ambiente tradicional. Continúa hasta Agadir, donde termina este circuito de 5 días por Marruecos.",
    },
  ],
  included: [
    "Transporte privado con aire acondicionado",
    "Conductor profesional durante el circuito",
    "4 noches de alojamiento",
    "Desayunos según el alojamiento reservado",
    "Cenas según el alojamiento reservado",
    "Excursión en 4x4 a Erg Chigaga si está confirmada en la reserva",
  ],
  notIncluded: [
    "Almuerzos y bebidas",
    "Entradas a monumentos y visitas opcionales",
    "Paseo en dromedario si no está incluido en la reserva",
    "Propinas",
    "Gastos personales",
    "Seguro de viaje",
  ],
  faq: [
    {
      question: "¿Dónde termina este circuito?",
      answer:
        "El circuito termina en Agadir después de visitar Tata y Taroudant.",
    },
    {
      question: "¿Se visita el desierto de Merzouga y Erg Chigaga?",
      answer:
        "Sí. El itinerario incluye Merzouga y la región de Erg Chigaga, aunque las actividades y los alojamientos deben confirmarse según la reserva.",
    },
    {
      question: "¿El recorrido es privado?",
      answer:
        "Sí, el circuito está planteado como un viaje privado con transporte y conductor para tu grupo.",
    },
    {
      question: "¿Se puede personalizar el itinerario?",
      answer:
        "Sí, puedes solicitar cambios en las paradas, alojamientos y actividades según tus preferencias y el tiempo disponible.",
    },
  ],
},



]

export const destinos = [
  {
    slug: "marrakech",
    name: "Marrakech",
    image: "/images/marrakech.webp",
    description:
      "Descubre Marrakech, la Ciudad Roja de Marruecos, con su medina histórica, sus zocos tradicionales, sus palacios y la famosa plaza Jemaa el-Fna.",
  },
  {
    slug: "fez",
    name: "Fez",
    image: "/images/fes.webp",
    description:
      "Explora Fez, una de las ciudades imperiales de Marruecos, famosa por su medina medieval, sus madrasas históricas y su artesanía tradicional.",
  },
  {
    slug: "merzouga",
    name: "Merzouga (Erg Chebbi)",
    image: "/images/merzouga.webp",
    description:
      "Vive la experiencia del desierto del Sahara en Merzouga, conocido por las grandes dunas de Erg Chebbi, los paseos en dromedario y las noches bajo las estrellas.",
  },
  {
    slug: "zagora",
    name: "Zagora",
    image: "/images/zagora.webp",
    description:
      "Descubre Zagora, una puerta al Sahara rodeada de palmerales, oasis y paisajes áridos en el sur de Marruecos.",
  },
  {
    slug: "ait-ben-haddou",
    name: "Ait Ben Haddou",
    image: "/images/ait-benhaddou.webp",
    description:
      "Visita Ait Ben Haddou, un ksar histórico de adobe declarado Patrimonio de la Humanidad por la UNESCO y uno de los lugares más emblemáticos del sur de Marruecos.",
  },
  {
    slug: "dades-valle",
    name: "Valle del Dades",
    image: "/images/dades-valley.webp",
    description:
      "Explora el Valle del Dades, famoso por sus kasbahs, sus pueblos tradicionales, sus formaciones rocosas y sus paisajes de montaña.",
  },
  {
    slug: "todra-gorges",
    name: "Gargantas del Todra",
    image: "/images/todra-gorges.webp",
    description:
      "Descubre las Gargantas del Todra, un espectacular cañón de altas paredes rocosas situado cerca de Tinghir, en el sur de Marruecos.",
  },
  {
    slug: "tangier",
    name: "Tánger",
    image: "/tourpic/tangier.webp",
    description:
      "Conoce Tánger, una ciudad portuaria del norte de Marruecos con una medina histórica, vistas al estrecho de Gibraltar y una mezcla cultural única.",
  },
  {
    slug: "essaouira",
    name: "Essaouira",
    image: "/excursion/essaouira/essaouira.webp",
    description:
      "Visita Essaouira, una encantadora ciudad costera del Atlántico conocida por su medina histórica, sus murallas, su puerto pesquero y sus playas.",
  },
  {
    slug: "taghazout",
    name: "Taghazout",
    image: "/images/taghazout.webp",
    description:
      "Descubre Taghazout, un pueblo costero de Marruecos famoso por sus playas, sus olas para surfear y su ambiente relajado.",
  },
  {
    slug: "rabat",
    name: "Rabat",
    image: "/images/rabatt.webp",
    description:
      "Explora Rabat, la capital de Marruecos, con sus monumentos históricos, jardines, barrios modernos y vistas al océano Atlántico.",
  },
  {
    slug: "casablanca",
    name: "Casablanca",
    image: "/images/casablanca2.webp",
    description:
      "Descubre Casablanca, el centro económico de Marruecos, conocida por la Mezquita Hassan II, su arquitectura y su animado paseo marítimo.",
  },
  {
    slug: "ifrane",
    name: "Ifrane",
    image: "/images/ifrane.webp",
    description:
      "Visita Ifrane, una ciudad de montaña del Medio Atlas conocida por sus jardines, su arquitectura y los paisajes naturales de los alrededores.",
  },
  {
    slug: "meknes",
    name: "Meknes",
    image: "/excursion/meknes/meknes.webp",
    description:
      "Explora Meknes, una de las ciudades imperiales de Marruecos, famosa por sus murallas históricas, sus grandes puertas y su patrimonio arquitectónico.",
  },
  {
    slug: "ouarzazate",
    name: "Ouarzazate",
    image: "/images/ouarzazate.webp",
    description:
      "Descubre Ouarzazate, conocida como la puerta del desierto, con sus kasbahs históricas y sus paisajes cinematográficos.",
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    image: "/excursion/chefchaouen/chefchaouen.webp",
    description:
      "Visita Chefchaouen, la famosa ciudad azul de Marruecos, situada en las montañas del Rif y conocida por sus calles pintorescas.",
  },
  {
    slug: "dakhla",
    name: "Dakhla",
    image: "/images/dakhla.webp",
    description:
      "Descubre Dakhla, un destino costero conocido por su gran laguna, sus paisajes desérticos y las condiciones ideales para practicar kitesurf.",
  },
  {
    slug: "agadir",
    name: "Agadir",
    image: "/images/agadir.webp",
    description:
      "Disfruta de Agadir, una ciudad costera del sur de Marruecos famosa por sus playas, su paseo marítimo y su clima soleado.",
  },
  
  
  
]

