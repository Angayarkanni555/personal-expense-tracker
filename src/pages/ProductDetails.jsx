import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import Status from '../components/Status'
import { useCart } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(`/products/${encodeURIComponent(id)}`)
  const { addToCart } = useCart()

  if (loading) return <Status loading />
  // An unknown id can fail or come back empty
  if (error || !data?.title) return <Status />

  return (
    <>
      <Link to="/">← Back to products</Link>
      <article className="details">
        <img src={data.image} alt={data.title} />
        <div>
          <h1>{data.title}</h1>
          <p>{data.category}</p>
          <p>★ {data.rating.rate} ({data.rating.count} ratings)</p>
          <p className="price">${data.price.toFixed(2)}</p>
          <p>{data.description}</p>
          <button onClick={() => addToCart(data)}>Add to cart</button>
        </div>
      </article>
    </>
  )
}
