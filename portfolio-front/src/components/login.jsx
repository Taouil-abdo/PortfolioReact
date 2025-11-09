import React, { useState } from 'react'

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `
            mutation Login($input: LoginInput!) {
              login(input: $input) {
                user {
                  id
                  firstName
                  lastName
                  email
                }
                accessToken
              }
            }
          `,
          variables: {
            input: { email, password }
          }
        })
      })

      const result = await response.json()
      console.log('Login response:', result)

      if (result.errors) {
        setError(result.errors[0].message)
      } else {
        localStorage.setItem('token', result.data.login.accessToken)
        onLogin(result.data.login.user)
      }
    } catch (err) {
      console.log('Login error:', err)
      setError('Network error. Check if backend is running on port 5200.')
    }

    setLoading(false)
  }

  return (
    <div className="auth-container">
      <h2 className="auth-title">Welcome Back!</h2>
      <p className="auth-subtitle">Sign in to your portfolio</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="auth-switch">
        Don't have an account?{' '}
        <span onClick={onGoToRegister} className="auth-link">
          Create one here
        </span>
      </p>
    </div>
  )
}

export default Login