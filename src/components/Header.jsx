import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slices/authSlice'

function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const cartItems = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logout())
  }

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="pb15">
      <nav className="ptb15 prl30 flex jfspace-between itemscenter">
        <div>
          <Link to="/">
            <img src="/assets/imgs/logo.jpg" alt="Логотип" style={{ width: '50px', height: 'auto' }} />
          </Link>
        </div>
        <div className="gap25 flex itemscenter">
          <Link to="/" className="links textcolor">Главная</Link>
          <Link to="/cart" className="links textcolor">
            Корзина {cartItemsCount > 0 && `(${cartItemsCount})`}
          </Link>
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link to="/admin" className="links textcolor">Админка</Link>
              )}
              <span className="links textcolor">{user?.name || user?.email}</span>
              <button onClick={handleLogout} className="links textcolor" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="links textcolor">Войти</Link>
              <Link to="/register" className="links textcolor">Регистрация</Link>
            </>
          )}
        </div>
      </nav>
      <hr className="separator" />
      <Link to="/" className="textcolor brands flex jfcenter">
        Blueberries - Большая распродажа года
      </Link>
      <hr className="separator" />
    </header>
  )
}

export default Header

