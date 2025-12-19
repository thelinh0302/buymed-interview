import { createContext } from 'react'
import type { Repositories } from '../repositories/ProductRepository'

export const RepositoryContext = createContext<Repositories | null>(null)
