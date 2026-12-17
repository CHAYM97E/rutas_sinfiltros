// English texts of the /api routes (error responses and internal emails).
import type { es } from "../../es/server/api"

export const en: typeof es = {
  errors: {
    mailNotConfigured: "The email service is not configured.",
    missingFields: "Some required fields are missing.",
    allFieldsRequired: "All fields are required.",
    invalidEmail: "Invalid email format.",
    wrongSecurityCode: "Incorrect security code.",
    bookingNotSent: "The booking could not be sent.",
    messageNotSent: "The message could not be sent.",
    unexpected: "An unexpected error occurred.",
  },
  booking: {
    subject: "New booking: {0}",
    heading: "New booking request",
    tour: "Tour",
    name: "Name",
    email: "Email",
    phone: "Phone",
    travelDate: "Travel date",
    travelers: "Number of travellers",
    specialRequests: "Special requests",
  },
  contact: {
    subject: "New contact message: {0}",
    heading: "New message from the website",
    name: "Name",
    email: "Email",
    subjectLabel: "Subject",
    message: "Message",
  },
  customerLanguage: "Customer language",
  languageNames: { es: "Spanish", en: "English" },
}
