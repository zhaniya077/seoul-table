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

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <button
          type="button"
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
              type="button"
              className="login-nav-button"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="login-nav-button"
              onClick={onLogin}
            >
              Login
            </button>

            <button
              type="button"
              className="register-nav-button"
              onClick={onRegister}
            >
              Register
            </button>
          </>
        )}

        <button
          type="button"
          className="theme-button"
          onClick={onToggleTheme}
          aria-label="Dark mode"
          aria-pressed={theme === "dark"}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button
          type="button"
          className="cart-nav-button"
          onClick={onOpenCart}
          aria-label={`Cart (${cartCount} items)`}
        >
          Cart ({cartCount})
        </button>
      </nav>
    </header>
  )
}

export default Header
