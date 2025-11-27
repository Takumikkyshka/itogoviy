import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product.id,
      quantity: 1,
      price: product.price,
      title: product.title,
    }))
  }

  return (
    <article>
      <Link to={`/product/${product.id}`}>
        <img 
          src={product.image || '/assets/imgs/mchosejet75.webp'} 
          alt={product.title}
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '15px' }}
        />
      </Link>
      <h4>{product.title}</h4>
      <p>{product.description}</p>
      <div className="costbutton">
        <b>{product.price} рублей</b>
        <button onClick={handleAddToCart}>В корзину</button>
      </div>
    </article>
  )
}

export default ProductCard

