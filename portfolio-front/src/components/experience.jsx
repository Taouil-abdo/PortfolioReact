import React, { useState, useEffect } from 'react'

function Experience() {
  const [experiences, setExperiences] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get experience when component loads
  useEffect(() => {
    fetchExperience()
  }, [])

  const fetchExperience = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          query: `
            query {
              getExperiences {
                id
                title
                company
                description
                startDate
                endDate
              }
            }
          `
        })
      })

      const result = await response.json()

      if (result.errors) {
        setError('Could not load experience')
      } else {
        setExperiences(result.data.getExperiences || [])
      }
    } catch (err) {
      setError('Something went wrong')
    }
    setLoading(false)
  }

  // Format date to look nice
  const formatDate = (dateString) => {
    if (!dateString) return 'Present'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    })
  }

  if (loading) {
    return <div className="loading">Loading your experience...</div>
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  if (experiences.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Experience Added</h3>
        <p>You haven't added any work experience yet.</p>
      </div>
    )
  }

  return (
    <div className="experience-section">
      <h2>Work Experience</h2>
      <p className="section-subtitle">My professional journey</p>

      <div className="experience-timeline">
        {experiences.map(exp => (
          <div key={exp.id} className="experience-card">
            <div className="experience-header">
              <h3 className="job-title">{exp.title}</h3>
              <h4 className="company-name">{exp.company}</h4>
              <p className="job-dates">
                {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
              </p>
            </div>
            <p className="job-description">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience