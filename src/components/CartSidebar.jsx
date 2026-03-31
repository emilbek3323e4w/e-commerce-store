import CardBoard from '../assets/cardboard.png'

function CartSidebar({ isOpen, onClose, cartItems, totalPrice, removeFromCart }) {
  
  const rawSum = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = (rawSum * 100 * 0.05).toLocaleString('ru-RU');

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>Корзина</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      <div className="cart-items-list">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <img src={CardBoard} alt="" />
             <h4>Корзина пустая</h4>
             <h5 className='empty-cart-desc'>Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.</h5>
          </div>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.title}</h4>
                <p className="cart-item-price">{(item.price * 100).toLocaleString('ru-RU')} ₽</p>
                <p className="cart-item-qty">Кол-во: {item.quantity}</p>
              </div>
              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="sidebar-footer">
          <div className="total-row">
            <span>Итого:</span>
            <div className="dots"></div>
            <span>{totalPrice}</span>
          </div>

          <div className="total-row">
            <span>Налог 5%:</span>
            <div className="dots"></div>
            <span>{tax} ₽</span>
          </div>

          <button className="checkout-btn">
            Оформить заказ
            <span className="arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default CartSidebar;
