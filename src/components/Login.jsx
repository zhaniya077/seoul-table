import { useState } from "react"

function Login({
  registeredUser,
  onLogin,
  onGoToRegister,
  onGoHome,
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    if (
      !registeredUser ||
      email.trim().toLowerCase() !== registeredUser.email.trim().toLowerCase() ||
      password !== registeredUser.password
    ) {
      setError('Incorrect email or password.')
      return
    }

    setError('')
    alert('Login successful!')
    onLogin(registeredUser)
  }

  return (
    <section className="auth-page">
      <div className="auth-card">

        <button
          className="back-button"
          type="button"
          onClick={onGoHome}
        >
          ← Back to Store
        </button>

        <p className="section-label">WELCOME BACK</p>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <label htmlFor="Login-EmailAddress">
            Email Address
          </label>

          <input
            id="Login-EmailAddress"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
            }}
            placeholder="Enter your email"
          />

          <label htmlFor="Login-Password">
            Password
          </label>

          <input
            id="Login-Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            placeholder="Enter your password"
          />

          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) =>
                setShowPassword(event.target.checked)
              }
            />
            <span>Show password</span>
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
          >
            Login
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{' '}

          <button
            type="button"
            onClick={onGoToRegister}
          >
            Register
          </button>
        </p>

      </div>
    </section>
  )
}

export default Login
