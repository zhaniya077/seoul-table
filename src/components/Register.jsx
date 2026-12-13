import { useState } from "react"
function Register({ onGoToLogin, onRegister, onGoHome }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please complete all required fields.')
      setSuccess('')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.')
      setSuccess('')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      setSuccess('')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      setSuccess('')
      return
    }

    if (!acceptedTerms) {
      setError('Please accept the terms and conditions.')
      setSuccess('')
      return
    }

    onRegister({
      fullName: fullName,
      email: email,
      password: password,
    })

    setError('')
    setSuccess('Registration successful! You can now log in.')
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

        <p className="section-label">CREATE ACCOUNT</p>

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>

          <label htmlFor="Register-FullName">Full Name</label>
          <input id="Register-FullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Enter your full name"
          />

          <label htmlFor="Register-EmailAddress">Email Address</label>
          <input id="Register-EmailAddress"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
          />

          <label htmlFor="Register-Password">Password</label>
          <input id="Register-Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 8 characters"
          />

          <label htmlFor="Register-ConfirmPassword">Confirm Password</label>
          <input id="Register-ConfirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(event) =>
              setConfirmPassword(event.target.value)
            }
            placeholder="Confirm your password"
          />

          <label className="terms">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) =>
                setAcceptedTerms(event.target.checked)
              }
            />

            <span>I accept the terms and conditions</span>
          </label>

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          {success && (
            <p className="auth-success">
              {success}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
          >
            Register
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?

          <button
            type="button"
            onClick={onGoToLogin}
          >
            Login
          </button>
        </p>

      </div>
    </section>
  )
}
export default Register
