// src/api.ts
import type { User } from './types'

const BASE = 'https://jsonplaceholder.typicode.com'

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE}/users`)
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`Failed to fetch users: ${res.status} ${res.statusText} ${txt}`)
  }
  const data = await res.json()
  // Ensure the returned shape matches our User type
  return data.map((u: any) => ({
    id: Number(u.id),
    name: String(u.name ?? ''),
    email: String(u.email ?? ''),
    phone: u.phone ?? '',
    company: { name: u.company?.name ?? '' },
  })) as User[]
}
