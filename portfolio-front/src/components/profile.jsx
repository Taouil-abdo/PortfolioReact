import React, { useState, useEffect } from 'react'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get profile data when component loads
  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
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
              getProfile {
                id
                name
                bio
                location
                email
                phone
              }
              getSkills {
                id
                name
                level
              }
            }
          `
        })
      })

      const result = await response.json()

      if (result.errors) {
        setError('Could not load profile')
      } else {
        setProfile(result.data.getProfile)
        setSkills(result.data.getSkills || [])
      }
    } catch (err) {
      setError('Something went wrong')
    }
    setLoading(false)
  }

  if (loading) {
    return <div className="loading">Loading your profile...</div>
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  if (!profile) {
    return (
      <div className="empty-state">
        <h3>No Profile Found</h3>
        <p>You haven't created your profile yet.</p>
      </div>
    )
  }

  return (
    <div className="profile-section">
      <h2>My Profile</h2>

      {/* Basic Info */}
      <div className="profile-card">
        <h3>Basic Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <strong>Name:</strong>
            <span>{profile.name}</span>
          </div>
          <div className="info-item">
            <strong>Email:</strong>
            <span>{profile.email}</span>
          </div>
          <div className="info-item">
            <strong>Phone:</strong>
            <span>{profile.phone}</span>
          </div>
          <div className="info-item">
            <strong>Location:</strong>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="profile-card">
        <h3>About Me</h3>
        <p className="bio-text">{profile.bio}</p>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div className="profile-card">
          <h3>My Skills</h3>
          <div className="skills-grid">
            {skills.map(skill => (
              <div key={skill.id} className="skill-item">
                <span className="skill-name">{skill.name}</span>
                <span className={`skill-level ${skill.level.toLowerCase()}`}>
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile