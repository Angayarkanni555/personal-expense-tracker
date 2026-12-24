import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import ProductCard from '../components/ProductCard'
import Status from '../components/Status'

export default function Home() {
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('')
  const categories = useFetch('/products/categories')
  const products = useFetch(category ? `/products/category/${encodeURIComponent(category)}` : '/products')

  const visible = (products.data ?? []).filter((p) =>
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  )
  if (sort) visible.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))

  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input aria-label="Search products" placeholder="Search products" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.data?.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {products.loading || products.error ? (
        <Status loading={products.loading} />
      ) : visible.length ? (
        <div className="grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <p>No products match your search.</p>
      )}
    </>
  )
}
