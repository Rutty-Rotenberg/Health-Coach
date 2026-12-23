import type { Client, ClientStatus } from './types'

export type StatusFilter = ClientStatus | 'all'

const onlyDigits = (text: string) => text.replace(/\D/g, '')

/** Searches by name, city, email or phone. Dashes and spaces in phone numbers do not matter. */
export function filterClients(clients: Client[], search: string, status: StatusFilter): Client[] {
  const text = search.trim().toLowerCase()
  const digits = /^[\d\s+-]+$/.test(text) ? onlyDigits(text) : ''

  return clients.filter((client) => {
    if (status !== 'all' && client.status !== status) return false
    if (!text) return true
    if (digits && onlyDigits(client.phone).includes(digits)) return true
    return [client.fullName, client.city, client.email].some((value) =>
      value?.toLowerCase().includes(text),
    )
  })
}
