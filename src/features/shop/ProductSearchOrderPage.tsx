import { CATEGORIES } from './data'
import Filters from './components/Filters'
import ProductTable from './components/ProductTable'
import CartSummary from './components/CartSummary'
import { useProductSearchOrder } from './useProductSearchOrder'

export default function ProductSearchOrderPage() {
  const {
    search, setSearch,
    category, setCategory,
    quantities,
    filtered,
    cartItems,
    handleChangeQuantity,
  } = useProductSearchOrder()

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      <header className="mb-4 sm:mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-brand-700 dark:text-brand-300 sm:text-3xl">Product Search & Order</h1>
        <div className="mt-2 h-1 w-16 rounded-full bg-brand-400" />
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Search products, set quantities, and review your order summary.</p>
      </header>

      <section className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Filters
          search={search}
          category={category}
          categories={CATEGORIES}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />
      </section>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <ProductTable
            products={filtered}
            quantities={quantities}
            onChangeQuantity={handleChangeQuantity}
          />
        </section>
        <section id="cart">
          <CartSummary items={cartItems} />
        </section>
      </div>
    </div>
  )
}
