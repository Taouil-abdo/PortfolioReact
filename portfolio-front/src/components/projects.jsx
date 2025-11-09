import React, { useState, useEffect } from 'react'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get projects when component loads
  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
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
              getProjects {
                id
                title
                description
                link
              }
            }
          `
        })
      })

      const result = await response.json()

      if (result.errors) {
        setError('Could not load projects')
      } else {
        setProjects(result.data.getProjects || [])
      }
    } catch (err) {
      setError('Something went wrong')
    }
    setLoading(false)
  }

  if (loading) {
    return <div className="loading">Loading your projects...</div>
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Projects Yet</h3>
        <p>You haven't added any projects to showcase.</p>
      </div>
    )
  }

  return (
    <div className="projects-section">
      <h2>My Projects</h2>
      <p className="section-subtitle">Here are some of my recent work</p>

      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            
            {project.link && (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects