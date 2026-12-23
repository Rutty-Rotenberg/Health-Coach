/** Every URL in the app, in one place, so links never contain hand-typed paths. */
export const paths = {
  home: '/',
  about: '/about',
  services: '/services',
  contact: '/contact',
  login: '/login',
  coach: {
    dashboard: '/coach',
    clients: '/coach/clients',
    newClient: '/coach/clients/new',
    client: (id: string) => `/coach/clients/${id}`,
    clientForm: (id: string, formKey: string) => `/coach/clients/${id}/forms/${formKey}`,
    editClient: (id: string) => `/coach/clients/${id}/edit`,
    calendar: '/coach/calendar',
    /** The calendar, opened on the week of the given date. */
    calendarWeek: (date: string) => `/coach/calendar?week=${date}`,
    newAppointment: (clientId?: string) =>
      clientId ? `/coach/calendar/new?client=${clientId}` : '/coach/calendar/new',
    appointment: (id: string) => `/coach/calendar/${id}`,
    editAppointment: (id: string) => `/coach/calendar/${id}/edit`,
    content: '/coach/content',
  },
  client: {
    dashboard: '/client',
    program: '/client/program',
    tasks: '/client/tasks',
    progress: '/client/progress',
    appointments: '/client/appointments',
    content: '/client/content',
  },
} as const
