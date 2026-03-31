import cartIcon from '../assets/Group.svg'
import favIcon from '../assets/zmdi_favorite-outline.svg'
import profileIcon from '../assets/Union.svg'
import logo from '../assets/image 4.png'

function Header({ cartTotal, onOpenCart }) {
    return(
        <header>
            <div className="logo-title">
                <img src={logo} alt="Kross Store logo" className="image-logo"/>
                <div className="name-desc">
                    <h1>KROSS STORE</h1>
                    <p>Магазин лучших кроссовок</p>
                </div>
            </div>
            <nav className="nav-links">
                <a href="#" className='shop-cart' onClick={(e) => { e.preventDefault(); onOpenCart(); }}>
                    <img src={cartIcon} alt="Shopping cart" />
                    <span>{cartTotal}</span>
                </a>
                <a href="#">
                    <img src={favIcon} alt="Favorites" />
                    Закладки
                </a>
                <a href="#">
                    <img src={profileIcon} alt="User profile" />
                    Профиль
                </a>
            </nav>
        </header>
    )
}
export default Header