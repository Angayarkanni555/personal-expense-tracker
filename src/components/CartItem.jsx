import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { changeQty, removeItem } = useCart()
  const { id, title, price, image, qty } = item

  return (
    <div className="row">
      <img src={image} alt={title} />
      <div>
        <h2>{title}</h2>
        <p>${price.toFixed(2)} × {qty} = ${(price * qty).toFixed(2)}</p>
        <button aria-label="Decrease quantity" onClick={() => changeQty(id, -1)}>−</button>
        <span> {qty} </span>
        <button aria-label="Increase quantity" onClick={() => changeQty(id, 1)}>+</button>{' '}
        <button onClick={() => removeItem(id)}>Remove</button>
      </div>
    </div>
  )
}
