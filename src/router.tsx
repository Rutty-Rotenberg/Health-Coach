import { createBrowserRouter, type RouteObject } from 'react-router'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { clientNav, coachNav, publicNav } from '@/components/layout/navigation'
import { RequireRole } from '@/features/auth/RequireRole'
import { paths } from '@/lib/paths'
import { CalendarPage } from '@/pages/coach/CalendarPage'
import { ClientProfilePage } from '@/pages/coach/ClientProfilePage'
import { ClientsPage } from '@/pages/coach/ClientsPage'
import { EditAppointmentPage } from '@/pages/coach/EditAppointmentPage'
import { EditClientPage } from '@/pages/coach/EditClientPage'
import { MeetingPage } from '@/pages/coach/MeetingPage'
import { NewAppointmentPage } from '@/pages/coach/NewAppointmentPage'
import { NewClientPage } from '@/pages/coach/NewClientPage'
import { QuestionnairePage } from '@/pages/coach/QuestionnairePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { LoginPage } from '@/pages/public/LoginPage'
import { RouteErrorPage } from '@/pages/RouteErrorPage'
import type { NavItem } from '@/types/navigation'

/** Temporary: one placeholder per menu item. Replace with real pages phase by phase. */
const placeholderRoutes = (items: NavItem[]): RouteObject[] =>
  items.map(({ to, label }) => ({ path: to, element: <PlaceholderPage title={label} /> }))

/** Menu items of the coach that already have a real page. */
const builtCoachPages: string[] = [paths.coach.clients, paths.coach.calendar]

export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <PublicLayout />,
        children: [...placeholderRoutes(publicNav), { path: '*', element: <NotFoundPage /> }],
      },
      { path: paths.login, element: <LoginPage /> },
      {
        element: <RequireRole role="coach" />,
        children: [
          {
            element: (
              <DashboardLayout
                navItems={coachNav}
                homePath={paths.coach.dashboard}
                areaLabel="ממשק ניהול למאמנת"
              />
            ),
            children: [
              ...placeholderRoutes(coachNav.filter(({ to }) => !builtCoachPages.includes(to))),
              { path: paths.coach.clients, element: <ClientsPage /> },
              { path: paths.coach.newClient, element: <NewClientPage /> },
              { path: paths.coach.client(':clientId'), element: <ClientProfilePage /> },
              { path: paths.coach.clientForm(':clientId', ':formKey'), element: <QuestionnairePage /> },
              { path: paths.coach.editClient(':clientId'), element: <EditClientPage /> },
              { path: paths.coach.calendar, element: <CalendarPage /> },
              { path: paths.coach.newAppointment(), element: <NewAppointmentPage /> },
              { path: paths.coach.appointment(':appointmentId'), element: <MeetingPage /> },
              { path: paths.coach.editAppointment(':appointmentId'), element: <EditAppointmentPage /> },
            ],
          },
        ],
      },
      {
        element: <RequireRole role="client" />,
        children: [
          {
            element: (
              <DashboardLayout
                navItems={clientNav}
                homePath={paths.client.dashboard}
                areaLabel="המרחב האישי שלך"
              />
            ),
            children: placeholderRoutes(clientNav),
          },
        ],
      },
    ],
  },
])
