import { useMemo, useState } from 'react'
import { SAMPLE_PRODUCTS } from './data'
import type { ShopProduct } from './types'

export function useProductSearchOrder() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'All' | string>('All')
  const [quantities, setQuantities] = useState<Record<number, number>>({})

  const filtered: ShopProduct[] = useMemo(() => {
    let list = SAMPLE_PRODUCTS
    if (category !== 'All') list = list.filter(p => p.category === category)
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(p => p.name.toLowerCase().includes(q))
    }
    return list
  }, [search, category])

  const cartItems = useMemo(() => {
    return Object.entries(quantities)
      .map(([id, qty]) => ({ product: SAMPLE_PRODUCTS.find(p => p.id === Number(id))!, qty }))
      .filter(it => it.product && it.qty > 0)
  }, [quantities])

  function handleChangeQuantity(id: number, qty: number) {
    setQuantities(prev => ({ ...prev, [id]: qty }))
  }

  return {
    // state
    search, setSearch,
    category, setCategory,
    quantities, setQuantities,
    // derived
    filtered,
    cartItems,
    // actions
    handleChangeQuantity,
  }
}

export default useProductSearchOrder
