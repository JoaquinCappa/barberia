/**
 * Textos del flujo público de reservas en español e inglés.
 * El idioma se guarda en la cookie "lang" (la cambia el botón ES/EN
 * o el parámetro ?lang=en en la URL).
 */
export type Lang = "es" | "en";

export const LANG_COOKIE = "lang";

export function normalizeLang(value: string | null | undefined): Lang {
  return value === "en" ? "en" : "es";
}

export const locales: Record<Lang, string> = {
  es: "es-AR",
  en: "en-US",
};

const dict = {
  es: {
    business: "Barbería",
    whatsapp: "Escribinos por WhatsApp",
    whatsappText: (name: string) => `Hola ${name}! Quería hacer una consulta.`,
    servicesEyebrow: "Servicios",
    chooseService: "Elegí tu servicio",
    chooseServiceHint:
      "Seleccioná el servicio que querés realizar para ver los turnos disponibles.",
    noServices: "Esta barbería todavía no tiene servicios disponibles.",
    choose: "Elegir",
    footer: "Reservá tu turno de forma rápida y sencilla.",
    gallery: "Galería",
    showPlacePhotos: "Ver fotos del lugar",
    hidePhotos: "Ocultar fotos",
    showWork: "Ver trabajos",
    hideWork: "Ocultar trabajos",
    coverAlt: (name: string) => `Portada de ${name}`,
    logoAlt: (name: string) => `Logo de ${name}`,
    photoAlt: (name: string) => `Foto de ${name}`,
    workAlt: (name: string) => `Trabajo de ${name}`,
    backToServices: "Volver a servicios",
    backToBarbers: "Volver a profesionales",
    professionalEyebrow: "Profesional",
    chooseBarber: "Elegí tu barbero",
    chooseBarberHint:
      "Seleccioná quién querés que te atienda para ver los días y horarios disponibles.",
    noBarbers: "Esta barbería todavía no tiene barberos disponibles.",
    chooseDayAndTime: "Elegir día y horario",
    myAccount: "Mi cuenta",
    serviceEyebrow: "Servicio",
    dateEyebrow: "Fecha",
    chooseDay: "Elegí el día",
    chooseDayHint: "Seleccioná cuándo querés reservar tu turno.",
    calendar: "Calendario",
    calendarHint: "Seleccioná una fecha para verla entre los próximos días.",
    timesEyebrow: "Horarios",
    chooseTime: "Elegí el horario",
    loadingTimes: "Buscando horarios disponibles...",
    noTimes: "No hay horarios disponibles para este día.",
    oneTimeLeft: "Queda un solo horario disponible para este día.",
    summary: "Resumen del turno",
    confirm: "Confirmar turno",
    confirming: "Confirmando...",
    confirmed: "Turno confirmado",
    redirecting: "Redirigiendo a tu cuenta...",
    loadTimesError: "No se pudieron cargar los horarios.",
    confirmError: "No se pudo confirmar el turno.",
    loginToBook: "Para confirmar el turno, ingresá o creá tu cuenta.",
    weekShort: ["LU", "MA", "MI", "JU", "VI", "SA", "DO"],
    labelService: "Servicio",
    labelDate: "Fecha",
    labelTime: "Hora",
    labelPrice: "Precio",
    prevMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    loginRedirecting: "Te llevamos a ingresar...",
    // Login y registro
    loginTitle: "Ingresar",
    loginHint: "Accedé a tu cuenta para gestionar tus turnos.",
    email: "Email",
    password: "Contraseña",
    loginError: "Email o contraseña incorrectos",
    loggingIn: "Ingresando...",
    noAccount: "¿No tenés cuenta?",
    createAccount: "Crear cuenta",
    registerTitle: "Creá tu cuenta",
    registerHint:
      "Reservá turnos más rápido y tené todos tus turnos en un solo lugar.",
    name: "Nombre",
    phone: "Teléfono",
    passwordMin: "Mínimo 8 caracteres",
    creatingAccount: "Creando cuenta...",
    or: "O",
    haveAccount: "¿Ya tenés una cuenta?",
    registerFooter: "Al crear tu cuenta vas a poder gestionar tus turnos desde Agenda.",
  },
  en: {
    business: "Barbershop",
    whatsapp: "Message us on WhatsApp",
    whatsappText: (name: string) => `Hi ${name}! I have a question.`,
    servicesEyebrow: "Services",
    chooseService: "Choose your service",
    chooseServiceHint: "Pick the service you want to see available times.",
    noServices: "This barbershop has no services available yet.",
    choose: "Choose",
    footer: "Book your appointment quickly and easily.",
    gallery: "Gallery",
    showPlacePhotos: "See photos of the shop",
    hidePhotos: "Hide photos",
    showWork: "See their work",
    hideWork: "Hide work",
    coverAlt: (name: string) => `${name} cover`,
    logoAlt: (name: string) => `${name} logo`,
    photoAlt: (name: string) => `Photo of ${name}`,
    workAlt: (name: string) => `Work by ${name}`,
    backToServices: "Back to services",
    backToBarbers: "Back to barbers",
    professionalEyebrow: "Barber",
    chooseBarber: "Choose your barber",
    chooseBarberHint: "Pick who you'd like to see to view available days and times.",
    noBarbers: "This barbershop has no barbers available yet.",
    chooseDayAndTime: "Choose day and time",
    myAccount: "My account",
    serviceEyebrow: "Service",
    dateEyebrow: "Date",
    chooseDay: "Choose a day",
    chooseDayHint: "Pick when you'd like your appointment.",
    calendar: "Calendar",
    calendarHint: "Pick a date to see it among the next days.",
    timesEyebrow: "Times",
    chooseTime: "Choose a time",
    loadingTimes: "Looking for available times...",
    noTimes: "No times available for this day.",
    oneTimeLeft: "Only one time left for this day.",
    summary: "Appointment summary",
    confirm: "Confirm appointment",
    confirming: "Confirming...",
    confirmed: "Appointment confirmed",
    redirecting: "Taking you to your account...",
    loadTimesError: "We couldn't load the available times.",
    confirmError: "We couldn't confirm the appointment.",
    loginToBook: "To confirm, log in or create an account.",
    weekShort: ["MO", "TU", "WE", "TH", "FR", "SA", "SU"],
    labelService: "Service",
    labelDate: "Date",
    labelTime: "Time",
    labelPrice: "Price",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    loginRedirecting: "Taking you to log in...",
    loginTitle: "Log in",
    loginHint: "Access your account to manage your appointments.",
    email: "Email",
    password: "Password",
    loginError: "Wrong email or password",
    loggingIn: "Logging in...",
    noAccount: "Don't have an account?",
    createAccount: "Create account",
    registerTitle: "Create your account",
    registerHint: "Book faster and keep all your appointments in one place.",
    name: "Name",
    phone: "Phone",
    passwordMin: "At least 8 characters",
    creatingAccount: "Creating account...",
    or: "Or",
    haveAccount: "Already have an account?",
    registerFooter: "With your account you can manage your appointments in Agenda.",
  },
} as const;

export type Dict = (typeof dict)["es"];

export function getDict(lang: Lang): Dict {
  return dict[lang] as unknown as Dict;
}

/** Solo permite volver a rutas internas (evita redirecciones a otros sitios). */
export function safeNext(value: string | null | undefined): string | null {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}
