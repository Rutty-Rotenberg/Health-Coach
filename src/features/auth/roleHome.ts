import { paths } from '@/lib/paths'
import type { UserRole } from './types'

export const roleHome: Record<UserRole, string> = {
  coach: paths.coach.dashboard,
  client: paths.client.dashboard,
}
