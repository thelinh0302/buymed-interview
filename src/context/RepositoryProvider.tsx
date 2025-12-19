import { useMemo, type ReactNode } from 'react'
import type { Repositories } from '../repositories/ProductRepository'
import { InMemoryProductRepository } from '../repositories/InMemoryProductRepository'
import { RepositoryContext } from './repositoryContext'

export function RepositoryProvider({ children }: { children: ReactNode }) {
  const value = useMemo<Repositories>(() => ({
    productRepo: new InMemoryProductRepository(),
  }), [])

  return (
    <RepositoryContext.Provider value={value}>
      {children}
    </RepositoryContext.Provider>
  )
}
