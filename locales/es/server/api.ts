// Textos en español de las rutas /api (respuestas de error y correos internos).
export const es = {
  errors: {
    mailNotConfigured: "El servicio de correo no está configurado.",
    missingFields: "Faltan campos obligatorios.",
    allFieldsRequired: "Todos los campos son obligatorios.",
    invalidEmail: "Formato de correo electrónico no válido.",
    wrongSecurityCode: "Código de seguridad incorrecto.",
    bookingNotSent: "No se pudo enviar la reserva.",
    messageNotSent: "No se pudo enviar el mensaje.",
    unexpected: "Ocurrió un error inesperado.",
  },
  booking: {
    subject: "Nueva reserva: {0}",
    heading: "Nueva solicitud de reserva",
    tour: "Tour",
    name: "Nombre",
    email: "Email",
    phone: "Teléfono",
    travelDate: "Fecha del viaje",
    travelers: "Número de viajeros",
    specialRequests: "Solicitudes especiales",
  },
  contact: {
    subject: "Nuevo mensaje de contacto: {0}",
    heading: "Nuevo mensaje desde la web",
    name: "Nombre",
    email: "Email",
    subjectLabel: "Asunto",
    message: "Mensaje",
  },
  customerLanguage: "Idioma del cliente",
  languageNames: { es: "Español", en: "Inglés" },
}
