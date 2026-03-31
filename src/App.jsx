import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header'
import ProductGrid from './components/ProductGrid'
import ProductDetails from './components/ProductDetails';
import CartSidebar from './components/CartSidebar'
import './App.css'

function App() {
  const [allProducts, setAllProducts] = useState([])
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [search, setSearch] = useState("")

  useEffect(() => {
  fetch('https://dummyjson.com/products') 
    .then(response => response.json())
    .then(data => {
      setAllProducts(data.products)
      setLoading(false)
   })
    .catch(error => {
      console.error("Fetch error:", error);
      setLoading(false);
    })
}, [])

  let sum = 0;
  cartItems.forEach(cart => {
    sum += cart.price * cart.quantity;
  })
  const totalPrice = `${(sum * 100).toLocaleString('ru-RU')} руб.`;

  function addToCart(product){
    const existing = cartItems.find(item => item.id === product.id)
    if(existing){
      setCartItems(cartItems.map(item =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  function handleFilter(event){
    setSelectedGroup(event.target.value)
  }

  function handleSearch(newSearch){
    setSearch(newSearch)
  }

  const removeFromCart = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    if(!item) return;
    if(item.quantity > 1){
      setCartItems(cartItems.map(item =>
        item.id === itemId ? {...item, quantity: item.quantity -1} : item
      ));
    } else {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    }
  }
  
   return (
    <Router>
      <div className="wrapper">
        <div 
          className={`cart-overlay ${isCartOpen ? 'open' : ''}`} 
          onClick={() => setIsCartOpen(false)}
        ></div>

        <Header cartTotal={totalPrice} onOpenCart={() => setIsCartOpen(true)} />
        
        <Routes>
          <Route path="/" element={
            loading ? (
              <p className="loading-message">Loading...</p>
            ) : (
              <main className="content">
                <ProductGrid 
                  products={allProducts.filter(p => {
                    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
                    const matchesGroup = selectedGroup === "All" || p.category === selectedGroup;
                    return matchesSearch && matchesGroup;
                  })} 
                  onAddToCart={addToCart} 
                  cartItems={cartItems} 
                  search={search}
                  handleSearch={handleSearch}
                  handleFilter={handleFilter} 
                  selectedGroup={selectedGroup} 
                />
              </main>
            )
          } />
          <Route path="/product/:id" element={
            <ProductDetails products={allProducts} onAddToCart={addToCart} />
          } />
        </Routes>

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cartItems={cartItems} 
          totalPrice={totalPrice} 
          removeFromCart={removeFromCart} 
        />
      </div>
    </Router>
  );
}

export default App
