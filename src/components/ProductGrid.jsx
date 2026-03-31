
import ProductCard from './ProductCard'
import Search from './Search'
import Filter from './Filter'


function ProductGrid({ products, onAddToCart, cartItems, search, handleSearch, handleFilter, selectedGroup}) {
  return (
    <>
        <main>
        <div className='title-search'>
            <h1>Все кроссовки</h1>
            <Search search = {search} handleSearch = {handleSearch}/>
            <Filter handleFilter = {handleFilter} selectedGroup={selectedGroup}/>
        </div>

            <div className="card-wrapper">
                 {products.map(product => (
                <ProductCard 
                cartItems={cartItems}
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                />
            ))}
    </div>
        </main>
    </>
  )
}

export default ProductGrid