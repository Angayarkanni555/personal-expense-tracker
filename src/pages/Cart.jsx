import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, total } = useCart()

  if (!items.length) {
    return (
      <>
        <h1>Your cart is empty</h1>
        <Link to="/">Continue Shopping</Link>
      </>
    )
  }

  return (
    <>
      <h1>Your cart</h1>
      {items.map((item) => <CartItem key={item.id} item={item} />)}
      <h2>Grand total: ${total.toFixed(2)}</h2>
    </>
  )
}
