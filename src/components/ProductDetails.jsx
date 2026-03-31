import { useParams, Link } from 'react-router-dom';
import './ProductDetails.css';


function ProductDetails({ products, onAddToCart }) {
  const { id } = useParams();
  
  const product = products.find(p => p.id === Number(id));

  if (!product) return <div className="content">Товар не найден...</div>;

  return (
    <main className="product-page">
  <div className="container">
    <Link to="/" className="back-link">← Назад</Link>
    <div className="product-flex">
      <div className="product-image-side">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="product-info-side">
        <span className="category-tag">{product.category}</span>
        <h1>{product.title}</h1>
        <p className="description">{product.description}</p>
        <div className="price-section">
          <span className="price-amount">{(product.price * 100).toLocaleString('ru-RU')} руб.</span>
          <button className="add-to-cart-big" onClick={() => onAddToCart(product)}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  </div>
</main>
  );
}


export default ProductDetails