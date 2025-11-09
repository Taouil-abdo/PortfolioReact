import React, { useState, useEffect } from 'react'
import Login from './components/login'
import Register from './components/register'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)

  // Check if user is already logged in when app starts
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setCurrentPage('dashboard')
    }
  }, [])

  // Handle successful login
  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentPage('dashboard')
  }

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    setUser(null)
    setCurrentPage('login')
  }

  // Switch between login and register
  const goToRegister = () => setCurrentPage('register')
  const goToLogin = () => setCurrentPage('login')

  return (
    <div className="app">
      {currentPage === 'login' && (
        <Login onLogin={handleLogin} onGoToRegister={goToRegister} />
      )}
      
      {currentPage === 'register' && (
        <Register onLogin={handleLogin} onGoToLogin={goToLogin} />
      )}
      
      {currentPage === 'dashboard' && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App