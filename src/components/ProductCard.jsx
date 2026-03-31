import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart, cartItems }) {
  const isInCart = cartItems.find(item => item.id === product.id);

  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card-link">
        <img src={product.thumbnail} alt={product.title} className="card-img" />
        <h3 className="card-title">{product.title}</h3>
      </Link>

      <div className="card-content">
        <div className="price-column">
          <p className="price-label">ЦЕНА:</p>
          <p className="card-price">{(product.price * 100).toLocaleString('ru-RU')} руб.</p>
        </div>
        <button 
          className={isInCart ? 'card-btn active' : 'card-btn'} 
          onClick={() => onAddToCart(product)}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
