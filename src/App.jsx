import { useState, useEffect, useMemo, useCallback } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useShop } from "./context/ShopContext"
import { useFetch } from "./hooks/useFetch"
import DataState from "./components/DataState"
import Header from "./components/Header"
import ProductCard from "./components/ProductCard"
import ShoppingCart from "./components/ShoppingCart"
import Register from "./components/Register"
import Login from "./components/Login"
import AddProductForm from "./components/AddProductForm"
import CheckoutForm from "./components/CheckoutForm"
import SaleProductCard from "./components/SaleProductCard"
import OrderTracking from "./components/OrderTracking"
import "./App.css"
function App() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const id = pathname.split("/")[2]
  const { user, setUser, theme, setTheme, favorites } = useShop()
  const { data: products, loading, error, retry } = useFetch('/api/products')
  const { data: saleProducts, loading: saleLoading, error: saleError, retry: retrySales } = useFetch('/api/sales')
  const currentPage = pathname.slice(1) || 'home'
  const setCurrentPage = page => navigate(page === 'home' ? '/' : '/' + page)
  const showTracking = pathname === '/tracking'
  const setShowTracking = value => navigate(value ? '/tracking' : '/')
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [addedProducts, setAddedProducts] = useState(() => {
    const savedProducts = localStorage.getItem('seoulTableAddedDishes')

    return savedProducts
      ? JSON.parse(savedProducts)
      : []
  })
  const [sortOption, setSortOption] = useState('')
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('seoulTableCart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [registeredUser, setRegisteredUser] = useState(null)
  const [saleSort, setSaleSort] = useState('default')
  
  useEffect(() => {
    localStorage.setItem('seoulTableCart', JSON.stringify(cart))
  }, [cart])


  useEffect(() => {
    localStorage.setItem(
      'seoulTableAddedDishes',
    JSON.stringify(addedProducts)
  )
  }, [addedProducts])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 500)

    return () => {
      clearTimeout(timer)
    }
  }, [searchQuery])


  useEffect(() => {
    document.body.className = theme
  }, [theme])

  const handleAddProduct = (newProduct) => {
  setAddedProducts((prevProducts) => [
    ...prevProducts,
    newProduct,
  ])
}

  const allProducts = useMemo(() => [...products, ...addedProducts], [products, addedProducts])


  const viewDetails = useCallback(product => navigate(`/menu/${product.id}`), [navigate])
  const showMessage = () => {
    navigate('/menu')
  }

  const addToCart = useCallback(product => {
    setCart(old => old.some(item => item.id === product.id) ? old.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item) : [...old, {...product, quantity: 1}])
  }, [])

const buyNow = useCallback(product => { addToCart(product); navigate("/cart") }, [addToCart,navigate])

  const increaseQuantity = (productId) => {
  setCart(
    cart.map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  )
}

const handleCheckout = () => {
  if (!user) {
    alert('Please log in to continue to checkout.')
    setIsCartOpen(false)
    setCurrentPage('login')
    return
  }

  setIsCartOpen(false)
  setCurrentPage('checkout')
}

const decreaseQuantity = (productId) => {
  setCart(
    cart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  )
}

const removeFromCart = (productId) => {
  setCart(
    cart.filter((item) => item.id !== productId)
  )
}

  const cartCount = cart.reduce(
  (total, item) => total + item.quantity,
  0
)
  const filteredProducts = useMemo(() => allProducts.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(debouncedSearch.toLowerCase())

  const matchesCategory =
    selectedCategory === 'All' ||
    product.category === selectedCategory

  return matchesSearch && matchesCategory && (pathname !== "/favorites" || favorites.includes(product.id))
}), [allProducts, debouncedSearch, selectedCategory, pathname, favorites])

const sortedProducts = useMemo(() => [...filteredProducts].sort((a, b) => {
  if (sortOption === 'price-low') {
    return a.price - b.price
  }

  if (sortOption === 'price-high') {
    return b.price - a.price
  }

  if (sortOption === 'name-az') {
    return a.name.localeCompare(b.name)
  }

  if (sortOption === 'name-za') {
    return b.name.localeCompare(a.name)
  }

  return 0
}), [filteredProducts, sortOption])

const sortedSaleProducts = [...saleProducts].sort((a, b) => {
  const priceA = Math.round(
    a.oldPrice * (1 - a.discount / 100)
  )

  const priceB = Math.round(
    b.oldPrice * (1 - b.discount / 100)
  )

  if (saleSort === 'price-low') {
    return priceA - priceB
  }

  if (saleSort === 'price-high') {
    return priceB - priceA
  }

  if (saleSort === 'discount-high') {
    return b.discount - a.discount
  }

  if (saleSort === 'discount-low') {
    return a.discount - b.discount
  }

  return a.id - b.id
})


if (pathname.startsWith('/menu/')) {
 const product = allProducts.find(p => String(p.id) === id)
 return <main><button onClick={() => navigate('/menu')}>Back to menu</button><DataState loading={loading} error={error} retry={retry}>{product ? <article className="product-card"><img src={product.image} alt={product.name}/><h1>{product.name}</h1><p>{product.fullDescription}</p><p>{product.additionalInfo}</p><p>{product.price} ₸</p><button onClick={() => addToCart(product)}>Add to Cart</button></article> : <p>Dish not found</p>}</DataState></main>
}
if (!['/','/menu','/favorites','/about','/contact','/register','/login','/checkout','/tracking','/cart'].includes(pathname)) return <main><h1>404 — Page not found</h1><button onClick={() => navigate('/')}>Home</button></main>
if (currentPage === 'register') {
  return (
    <Register
      onGoHome={() => setCurrentPage('home')}
      onGoToLogin={() => setCurrentPage('login')}
      onRegister={(newUser) => setRegisteredUser(newUser)}
    />
  )
}

if (currentPage === 'login') {
  return (
    <Login
      registeredUser={registeredUser}
      onGoHome={() => setCurrentPage('home')}
      onGoToRegister={() => setCurrentPage('register')}
      onLogin={(loggedInUser) => {
        setUser(loggedInUser)
        setCurrentPage('home')
      }}
    />
  )
}

if (currentPage === 'checkout' && !user) return <main><h1>Please log in</h1><button onClick={() => navigate('/login')}>Login</button></main>
if (currentPage === 'checkout') {
  return (
    <CheckoutForm
      onGoHome={() => navigate("/")}
      cart={cart}
      onPlaceOrder={() => setCart([])}
      onClearCart={() => setCart([])}
    />
  )
}

if (showTracking) {
  return (
    <div className="tracking-wrapper">
      <button
        className="back-to-shop"
        onClick={() => setShowTracking(false)}
      >
        ← Back to Shop
      </button>

      <OrderTracking />
    </div>
  )
}

  return (
  <>
    <Header
      onOpenTracking={() => setShowTracking(true)}
      cartCount={cartCount}
      onOpenCart={() => navigate("/cart")}
      onRegister={() => setCurrentPage('register')}
      onLogin={() => setCurrentPage('login')}
      user={user}
      onLogout={() => setUser(null)}
      theme={theme}
      onToggleTheme={() =>
        setTheme((prevTheme) =>
          prevTheme === 'light' ? 'dark' : 'light'
        )
      }
    />

    <main>
      {/* HOME */}
      {pathname === "/" && <>
      <section className="hero" id="home">
        <p className="subtitle">서울 식탁 · Korean kitchen</p>

        <h2>A taste of Seoul</h2>

        <p>
          Discover comforting Korean classics, street food and fresh dishes delivered to your door.
        </p>

        <button onClick={showMessage}>
          Explore Menu
        </button>
      </section>


      </>}
      {/* PRODUCTS */}
      {(pathname === "/" || pathname === "/menu" || pathname === "/favorites") && <>
      <section className="products" id="products">
        <p className="section-label">OUR MENU</p>
        <h2>{pathname === "/favorites" ? "Favorites" : "Popular Dishes"}</h2>

        {pathname !== "/favorites" && <>
        <section className="sale-section" id="sale">
          <p className="section-label">LIMITED TIME OFFERS</p>
          <h2>Today's Specials</h2>

          <div className="sale-controls">
            <label htmlFor="sale-sort">Sort Offers:</label>

            <select
              id="sale-sort"
              value={saleSort}
              onChange={(event) => setSaleSort(event.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount-high">Discount: High to Low</option>
              <option value="discount-low">Discount: Low to High</option>
            </select>
          </div>

          <DataState loading={saleLoading} error={saleError} retry={retrySales} empty={!saleProducts.length}><div className="sale-grid">
            {sortedSaleProducts.map((product) => (
              <SaleProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div></DataState>
        </section>

        <AddProductForm
          onAddProduct={handleAddProduct}
        /></>}

        <div className="catalog-controls">
          <input
            type="text"
            aria-label="Search dishes" placeholder="Search dishes..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          <select
            aria-label="Category" value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Rice & Mains">Rice & Mains</option>
            <option value="Street Food">Street Food</option>
          <option value="Soups & Noodles">Soups & Noodles</option>
          <option value="Sides">Sides</option>
          <option value="Desserts & Drinks">Desserts & Drinks</option>
          </select>

          <select
            aria-label="Sort dishes" value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
          >
            <option value="">Sort By</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-az">Dish Name: A-Z</option>
            <option value="name-za">Dish Name: Z-A</option>
          </select>

          <button
            className="reset-button"
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('All')
              setSortOption('')
            }}
          >
            Reset Filters
          </button>
        </div>

      <DataState loading={loading} error={error} retry={retry}>{() => sortedProducts.length === 0 ? (
        <p className="no-products">
          No dishes found.
        </p>
      ) : (
      <div className="product-list">
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onViewDetails={viewDetails}
            onAddToCart={addToCart}
            onBuyNow={buyNow}
          />
        ))}
      </div>
)}</DataState>
      </section></>}


      {/* ABOUT US */}
      {(pathname === "/" || pathname === "/about") &&
      <section className="about" id="about">
        <div>
          <p className="section-label">ABOUT US</p>

          <h2>From Seoul to your table</h2>

          <p>
            SEOUL TABLE is a Korean restaurant concept inspired by the vibrant food culture of Seoul. Enjoy familiar classics, warming soups and street food favorites.
          </p>

          <p>
            Explore our menu, discover seasonal offers and order your favorite dishes for delivery. Every dish is presented with ingredients and helpful information.
          </p>
        </div>
      </section>


      }
      {/* CONTACT */}
      {(pathname === "/" || pathname === "/contact") &&
      <section className="contact" id="contact">
        <p className="section-label">GET IN TOUCH</p>

        <h2>Contact Us</h2>

        <p>
          Have questions about our menu? We are happy to help.
        </p>

        <div className="contact-info">
          <p>
            <strong>Email:</strong> hello@example.com
          </p>

          <p>
            <strong>Phone:</strong> +7 700 123 45 67
          </p>

          <p>
            <strong>Location:</strong> Almaty, Kazakhstan
          </p>
        </div>
      </section>
      }
    </main>


    {/* FOOTER */}
    <footer>
      <p>© 2026 SEOUL TABLE. All rights reserved.</p>
    </footer>


    {/* PRODUCT DETAILS MODAL */}
    {(isCartOpen || pathname === "/cart") && (
      <ShoppingCart
        cart={cart}
        onClose={() => {setIsCartOpen(false); navigate("/menu")}}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
    )}
  </>
)
}
export default App
