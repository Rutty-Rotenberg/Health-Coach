import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  ListChecks,
  TrendingUp,
  Users,
} from 'lucide-react'
import { paths } from '@/lib/paths'
import type { NavItem } from '@/types/navigation'

export const publicNav: NavItem[] = [
  { label: 'דף הבית', to: paths.home, end: true },
  { label: 'אודות', to: paths.about },
  { label: 'שירותים ותוכניות', to: paths.services },
  { label: 'צור קשר', to: paths.contact },
]

export const coachNav: NavItem[] = [
  { label: 'לוח בקרה', to: paths.coach.dashboard, icon: LayoutDashboard, end: true },
  { label: 'מתאמנות', to: paths.coach.clients, icon: Users },
  { label: 'יומן פגישות', to: paths.coach.calendar, icon: CalendarDays },
  { label: 'ספריית תוכן', to: paths.coach.content, icon: BookOpen },
]

export const clientNav: NavItem[] = [
  { label: 'לוח בקרה', to: paths.client.dashboard, icon: LayoutDashboard, end: true },
  { label: 'התוכנית שלי', to: paths.client.program, icon: ClipboardList },
  { label: 'המשימות שלי', to: paths.client.tasks, icon: ListChecks },
  { label: 'ההתקדמות שלי', to: paths.client.progress, icon: TrendingUp },
  { label: 'הפגישות שלי', to: paths.client.appointments, icon: CalendarDays },
  { label: 'ספריית תוכן', to: paths.client.content, icon: BookOpen },
]
