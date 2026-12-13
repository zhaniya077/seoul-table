import { Link } from "react-router-dom"
function Header({
  cartCount,
  onOpenCart,
  onRegister,
  onLogin,
  user,
  onLogout,
  theme,
  onToggleTheme,
  onOpenTracking,
}) {
  return (
    <header className="header">
      <h1>SEOUL TABLE</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link><Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <button
          className="login-nav-button"
          onClick={onOpenTracking}
        >
          Order Tracking
        </button>

        {user ? (
          <>
            <span className="user-name">
              Hello, {user.fullName}
            </span>

            <button
              className="login-nav-button"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="login-nav-button"
              onClick={onLogin}
            >
              Login
            </button>

            <button
              className="register-nav-button"
              onClick={onRegister}
            >
              Register
            </button>
          </>
        )}

        <button className="theme-button" onClick={onToggleTheme}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>

        <button
          className="cart-nav-button"
          onClick={onOpenCart}
        >
          Cart ({cartCount})
        </button>
      </nav>
    </header>
  )
}
export default Header
