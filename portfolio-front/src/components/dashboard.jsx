import React, { useState, useEffect } from 'react'

function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [experiences, setExperiences] = useState([])
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])

  const ProfileTab = () => {
    const [profile, setProfile] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
      name: '', bio: '', location: '', email: '', phone: ''
    })
    const [loading, setLoading] = useState(true)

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
              }
            `
          })
        })
        
        const result = await response.json()
        if (result.data && result.data.getProfile) {
          setProfile(result.data.getProfile)
          setFormData(result.data.getProfile)
        }
      } catch (err) {
        console.log('No profile found')
      }
      setLoading(false)
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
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
              mutation UpdateProfile($input: ProfileInput!) {
                updateProfile(input: $input) {
                  id
                  name
                  bio
                  location
                  email
                  phone
                }
              }
            `,
            variables: { input: formData }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setProfile(result.data.updateProfile)
          setShowForm(false)
          alert('Profile updated successfully!')
        }
      } catch (err) {
        alert('Error updating profile')
      }
    }

    if (loading) {
      return <div className="loading">Loading profile...</div>
    }

    return (
      <div className="tab-content">
        <div className="section-header">
          <h2>My Profile</h2>
          <button onClick={() => setShowForm(!showForm)} className="add-btn">
            {showForm ? 'Cancel' : profile ? 'Edit Profile' : 'Create Profile'}
          </button>
        </div>

        {showForm && (
          <div className="form-card">
            <h3>{profile ? 'Edit Profile' : 'Create Profile'}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Location (City, Country)"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
              <textarea
                placeholder="Tell us about yourself..."
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                required
              />
              <button type="submit" className="save-btn">
                {profile ? 'Update Profile' : 'Create Profile'}
              </button>
            </form>
          </div>
        )}

        {profile ? (
          <div className="profile-display">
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
            
            <div className="profile-card">
              <h3>About Me</h3>
              <p className="bio-text">{profile.bio}</p>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <h3>No Profile Created</h3>
            <p>Create your profile to showcase your information.</p>
          </div>
        )}
      </div>
    )
  }

  const ProjectsTab = () => {
    const [showForm, setShowForm] = useState(false)
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
      title: '', description: '', link: ''
    })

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
        if (result.data) {
          setProjects(result.data.getProjects || [])
        }
      } catch (err) {
        console.log('Error loading projects')
      }
      setLoading(false)
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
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
              mutation CreateProject($input: ProjectInput!) {
                createProject(input: $input) {
                  id
                  title
                  description
                  link
                }
              }
            `,
            variables: { input: formData }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setProjects([...projects, result.data.createProject])
          setFormData({ title: '', description: '', link: '' })
          setShowForm(false)
        }
      } catch (err) {
        alert('Error saving project')
      }
    }

    const deleteProject = async (id) => {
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
              mutation DeleteProject($id: ID!) {
                deleteProject(id: $id)
              }
            `,
            variables: { id }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setProjects(projects.filter(proj => proj.id !== id))
        }
      } catch (err) {
        alert('Error deleting project')
      }
    }

    return (
      <div className="tab-content">
        <div className="section-header">
          <h2>My Projects</h2>
          <button onClick={() => setShowForm(!showForm)} className="add-btn">
            {showForm ? 'Cancel' : '+ Add Project'}
          </button>
        </div>

        {showForm && (
          <div className="form-card">
            <h3>Add New Project</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Project Title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
              <textarea
                placeholder="Project Description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
              <input
                type="url"
                placeholder="Project Link (optional)"
                value={formData.link}
                onChange={(e) => setFormData({...formData, link: e.target.value})}
              />
              <button type="submit" className="save-btn">Save Project</button>
            </form>
          </div>
        )}

        <div className="items-list">
          {loading ? (
            <div className="loading">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="empty-state">No projects added yet</div>
          ) : (
            projects.map(proj => (
              <div key={proj.id} className="item-card">
                <div className="item-header">
                  <h3>{proj.title}</h3>
                  <button onClick={() => deleteProject(proj.id)} className="delete-btn">Delete</button>
                </div>
                <p>{proj.description}</p>
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    View Project →
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  const ExperienceTab = () => {
    const [showForm, setShowForm] = useState(false)
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
      title: '', company: '', description: '', startDate: '', endDate: ''
    })

    useEffect(() => {
      fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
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
        if (result.data) {
          setExperiences(result.data.getExperiences || [])
        }
      } catch (err) {
        console.log('Error loading experiences')
      }
      setLoading(false)
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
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
              mutation CreateExperience($input: ExperienceInput!) {
                createExperience(input: $input) {
                  id
                  title
                  company
                  description
                  startDate
                  endDate
                }
              }
            `,
            variables: { input: formData }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setExperiences([...experiences, result.data.createExperience])
          setFormData({ title: '', company: '', description: '', startDate: '', endDate: '' })
          setShowForm(false)
        }
      } catch (err) {
        alert('Error saving experience')
      }
    }

    const deleteExperience = async (id) => {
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
              mutation DeleteExperience($id: ID!) {
                deleteExperience(id: $id)
              }
            `,
            variables: { id }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setExperiences(experiences.filter(exp => exp.id !== id))
        }
      } catch (err) {
        alert('Error deleting experience')
      }
    }

    return (
      <div className="tab-content">
        <div className="section-header">
          <h2>Work Experience</h2>
          <button onClick={() => setShowForm(!showForm)} className="add-btn">
            {showForm ? 'Cancel' : '+ Add Experience'}
          </button>
        </div>

        {showForm && (
          <div className="form-card">
            <h3>Add New Experience</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Job Title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                required
              />
              <textarea
                placeholder="Job Description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
              <input
                type="date"
                placeholder="Start Date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                required
              />
              <input
                type="date"
                placeholder="End Date (optional)"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              />
              <button type="submit" className="save-btn">Save Experience</button>
            </form>
          </div>
        )}

        <div className="items-list">
          {loading ? (
            <div className="loading">Loading experiences...</div>
          ) : experiences.length === 0 ? (
            <div className="empty-state">No experience added yet</div>
          ) : (
            experiences.map(exp => (
              <div key={exp.id} className="item-card">
                <div className="item-header">
                  <h3>{exp.title}</h3>
                  <button onClick={() => deleteExperience(exp.id)} className="delete-btn">Delete</button>
                </div>
                <h4>{exp.company}</h4>
                <p className="dates">{exp.startDate} - {exp.endDate || 'Present'}</p>
                <p>{exp.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  const SkillsTab = () => {
    const [showForm, setShowForm] = useState(false)
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
      name: '', level: 'Beginner'
    })

    useEffect(() => {
      fetchSkills()
    }, [])

    const fetchSkills = async () => {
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
        if (result.data) {
          setSkills(result.data.getSkills || [])
        }
      } catch (err) {
        console.log('Error loading skills')
      }
      setLoading(false)
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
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
              mutation CreateSkill($input: SkillInput!) {
                createSkill(input: $input) {
                  id
                  name
                  level
                }
              }
            `,
            variables: { input: formData }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setSkills([...skills, result.data.createSkill])
          setFormData({ name: '', level: 'Beginner' })
          setShowForm(false)
        }
      } catch (err) {
        alert('Error saving skill')
      }
    }

    const deleteSkill = async (id) => {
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
              mutation DeleteSkill($id: ID!) {
                deleteSkill(id: $id)
              }
            `,
            variables: { id }
          })
        })
        
        const result = await response.json()
        if (result.data) {
          setSkills(skills.filter(skill => skill.id !== id))
        }
      } catch (err) {
        alert('Error deleting skill')
      }
    }

    return (
      <div className="tab-content">
        <div className="section-header">
          <h2>My Skills</h2>
          <button onClick={() => setShowForm(!showForm)} className="add-btn">
            {showForm ? 'Cancel' : '+ Add Skill'}
          </button>
        </div>

        {showForm && (
          <div className="form-card">
            <h3>Add New Skill</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Skill Name (e.g., JavaScript, Design)"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <select
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: e.target.value})}
                required
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
              <button type="submit" className="save-btn">Save Skill</button>
            </form>
          </div>
        )}

        <div className="skills-grid">
          {loading ? (
            <div className="loading">Loading skills...</div>
          ) : skills.length === 0 ? (
            <div className="empty-state">No skills added yet</div>
          ) : (
            skills.map(skill => (
              <div key={skill.id} className="skill-card">
                <div className="skill-header">
                  <h3>{skill.name}</h3>
                  <button onClick={() => deleteSkill(skill.id)} className="delete-btn-small">×</button>
                </div>
                <span className={`skill-badge ${skill.level.toLowerCase()}`}>
                  {skill.level}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>My Portfolio</h1>
          {user && <p>Welcome back, {user.firstName}!</p>}
        </div>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="dashboard-nav">
        <button
          onClick={() => setActiveTab('profile')}
          className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
        >
          👤 Profile
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`nav-tab ${activeTab === 'projects' ? 'active' : ''}`}
        >
          💼 Projects
        </button>
        <button
          onClick={() => setActiveTab('experience')}
          className={`nav-tab ${activeTab === 'experience' ? 'active' : ''}`}
        >
          🏢 Experience
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`nav-tab ${activeTab === 'skills' ? 'active' : ''}`}
        >
          ⚡ Skills
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'projects' && <ProjectsTab />}
        {activeTab === 'experience' && <ExperienceTab />}
        {activeTab === 'skills' && <SkillsTab />}
      </div>
    </div>
  )
}

export default Dashboard