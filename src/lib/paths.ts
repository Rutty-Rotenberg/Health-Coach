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
