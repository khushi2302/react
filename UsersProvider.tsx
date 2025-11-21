// src/context/UsersProvider.tsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import type { User } from '../types'
import { fetchUsers } from '../api'

type UsersContextType = {
  users: User[]
  loading: boolean
  error: string | null
  addUser: (u: Omit<User, 'id'>) => void
  updateUser: (u: User) => void
  deleteUser: (id: number) => void
  reload: () => void
}

const UsersContext = createContext<UsersContextType | undefined>(undefined)

export const UsersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const load = async (signal?: AbortSignal) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchUsers()
      if (signal?.aborted) return
      setUsers(data)
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error')
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }

  useEffect(() => {
    const ac = new AbortController()
    load(ac.signal)
    return () => ac.abort()
  }, [])

  const addUser = (u: Omit<User, 'id'>) => {
    // create a locally-unique id
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setUsers((prev) => [{ ...u, id }, ...prev])
  }

  const updateUser = (updated: User) => {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)))
  }

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  const reload = () => {
    const ac = new AbortController()
    load(ac.signal)
  }

  return (
    <UsersContext.Provider value={{ users, loading, error, addUser, updateUser, deleteUser, reload }}>
      {children}
    </UsersContext.Provider>
  )
}

export const useUsers = (): UsersContextType => {
  const ctx = useContext(UsersContext)
  if (!ctx) throw new Error('useUsers must be used inside UsersProvider')
  return ctx
}
