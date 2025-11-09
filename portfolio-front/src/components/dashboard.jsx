import React, { useState } from 'react'

function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [experiences, setExperiences] = useState([])
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])

  const ProfileTab = () => (
    <div className="tab-content">
      <h2>My Profile</h2>
      <div className="profile-card">
        <h3>Welcome to your portfolio!</h3>
        <p>This is where your profile information will be displayed.</p>
        <p>You can add your bio, skills, and contact information here.</p>
      </div>
    </div>
  )

  const ProjectsTab = () => {
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
      title: '', description: '', link: ''
    })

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
          {projects.length === 0 ? (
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
    const [formData, setFormData] = useState({
      title: '', company: '', description: '', startDate: '', endDate: ''
    })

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
          {experiences.length === 0 ? (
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
    const [formData, setFormData] = useState({
      name: '', level: 'Beginner'
    })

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
          {skills.length === 0 ? (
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