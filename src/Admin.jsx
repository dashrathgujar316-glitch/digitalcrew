import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './admin.css'

const emptyForm = {
  title: '',
  description: '',
  technologies: '',
  live_url: '',
  github_url: '',
  image: null,
  image_url: '',
  image_path: ''
}

export default function Admin() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [projects, setProjects] = useState([])
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [activePage, setActivePage] = useState('overview')
  const [form, setForm] = useState(emptyForm)

  // FETCH PROJECTS
  async function fetchProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setMessage(error.message)
      return
    }

    setProjects(data || [])
  }

  // VERIFY ADMIN
  async function verifyAdmin(user) {
    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle()

    if (error || !data) {
      setSession(null)
      setIsAdmin(false)
      setMessage(error?.message || 'Admin access denied.')

      await supabase.auth.signOut()
      return false
    }

    setSession(user)
    setIsAdmin(true)

    await fetchProjects()

    return true
  }

  // AUTHENTICATION
  useEffect(() => {
    let mounted = true

    async function checkSession() {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (error) throw error

        if (mounted && data.session) {
          await verifyAdmin(data.session.user)
        }
      } catch (error) {
        if (mounted) {
          setMessage(error.message)
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    checkSession()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        if (!mounted) return

        if (event === 'SIGNED_OUT' || !currentSession) {
          setSession(null)
          setIsAdmin(false)
          setProjects([])
        }
      }
    )

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  // LOGIN
  async function login(e) {
    e.preventDefault()

    setMessage('Logging in...')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: e.target.email.value,
      password: e.target.password.value
    })

    if (error) {
      setMessage(error.message)
      return
    }

    const allowed = await verifyAdmin(data.user)

    if (allowed) {
      setMessage('Welcome back!')
    }
  }

  // LOGOUT
  async function logout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setMessage(error.message)
      return
    }

    setSession(null)
    setIsAdmin(false)
    setProjects([])
    setActivePage('overview')
    setMessage('')
  }

  // FORM INPUT
  function handleChange(e) {
    const { name, value, files } = e.target

    setForm(prev => ({
      ...prev,
      [name]: name === 'image'
        ? files[0] || null
        : value
    }))
  }

  // RESET FORM
  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setMessage('')
  }

  // EDIT PROJECT
  function editProject(project) {
    setEditingId(project.id)

    setForm({
      title: project.title || '',
      description: project.description || '',
      technologies: (project.technologies || []).join(', '),
      live_url: project.live_url || '',
      github_url: project.github_url || '',
      image: null,
      image_url: project.image_url || '',
      image_path: project.image_path || ''
    })

    setMessage('')
    setActivePage('add')
    window.scrollTo(0, 0)
  }

  // SAVE PROJECT
  async function saveProject(e) {
    e.preventDefault()

    if (!form.title.trim()) {
      setMessage('Project title is required.')
      return
    }

    if (!editingId && !form.image) {
      setMessage('Please select a project image.')
      return
    }

    if (form.image) {
      if (!form.image.type.startsWith('image/')) {
        setMessage('Please select a valid image.')
        return
      }

      if (form.image.size > 5 * 1024 * 1024) {
        setMessage('Image must be smaller than 5 MB.')
        return
      }
    }

    if (!session?.id) {
      setMessage('Please login again.')
      return
    }

    setSaving(true)
    setMessage('Saving project...')

    let imageUrl = form.image_url
    let imagePath = form.image_path
    let uploadedPath = null

    try {
      // IMAGE UPLOAD
      if (form.image) {
        const extension = form.image.name.split('.').pop()

        const path = `${session.id}/${crypto.randomUUID()}.${extension}`

        const { error: uploadError } = await supabase.storage
          .from('project-images')
          .upload(path, form.image)

        if (uploadError) throw uploadError

        uploadedPath = path
        imagePath = path

        const { data } = supabase.storage
          .from('project-images')
          .getPublicUrl(path)

        imageUrl = data.publicUrl
      }

      // PROJECT DATA
      const projectData = {
        title: form.title.trim(),
        description: form.description.trim(),

        technologies: form.technologies
          .split(',')
          .map(item => item.trim())
          .filter(Boolean),

        live_url: form.live_url.trim(),
        github_url: form.github_url.trim(),
        image_url: imageUrl,
        image_path: imagePath
      }

      // INSERT OR UPDATE
      const result = editingId
        ? await supabase
            .from('projects')
            .update(projectData)
            .eq('id', editingId)
        : await supabase
            .from('projects')
            .insert([projectData])

      if (result.error) throw result.error

      // REMOVE OLD IMAGE AFTER SUCCESSFUL UPDATE
      if (form.image && editingId && form.image_path) {
        await supabase.storage
          .from('project-images')
          .remove([form.image_path])
      }

      setMessage(
        editingId
          ? 'Project updated successfully!'
          : 'Project added successfully!'
      )

      setForm(emptyForm)
      setEditingId(null)
      setActivePage('projects')

      await fetchProjects()

    } catch (error) {
      if (uploadedPath) {
        await supabase.storage
          .from('project-images')
          .remove([uploadedPath])
      }

      setMessage('Error: ' + error.message)

    } finally {
      setSaving(false)
    }
  }

  // DELETE PROJECT
  async function deleteProject(project) {
    const confirmed = window.confirm(
      `Delete "${project.title}" permanently?`
    )

    if (!confirmed) return

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', project.id)

    if (error) {
      setMessage(error.message)
      return
    }

    if (project.image_path) {
      await supabase.storage
        .from('project-images')
        .remove([project.image_path])
    }

    setMessage('Project deleted successfully!')

    await fetchProjects()
  }

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="admin-loading">
        Loading Dashboard...
      </div>
    )
  }

  // LOGIN SCREEN
  if (!isAdmin) {
    return (
      <div className="login-page">
        <form className="login-card" onSubmit={login}>

          <div className="login-logo">DC</div>

          <span className="eyebrow">
            DIGITALCREW ADMIN
          </span>

          <h1>Welcome Back</h1>

          <p>
            Sign in to manage your workspace.
          </p>

          <label>Email Address</label>

          <input
            name="email"
            type="email"
            placeholder="Admin email"
            required
          />

          <label>Password</label>

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
          />

          <button className="primary-btn full-btn">
            Sign In →
          </button>

          <p className="status-message">
            {message}
          </p>

        </form>
      </div>
    )
  }

  // ADMIN DASHBOARD
  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="brand">

          <div className="brand-icon">
            DC
          </div>

          <div>
            <h2>DigitalCrew</h2>
            <span>ADMIN PANEL</span>
          </div>

        </div>

        <span className="sidebar-label">
          WORKSPACE
        </span>

        <button
          className={activePage === 'overview' ? 'nav-item active' : 'nav-item'}
          onClick={() => setActivePage('overview')}
        >
          <span>▦</span> Overview
        </button>

        <button
          className={activePage === 'projects' ? 'nav-item active' : 'nav-item'}
          onClick={() => setActivePage('projects')}
        >
          <span>◈</span> All Projects
        </button>

        <button
          className={activePage === 'add' ? 'nav-item active' : 'nav-item'}
          onClick={() => {
            cancelEdit()
            setActivePage('add')
          }}
        >
          <span>＋</span> Add Project
        </button>

        <div className="sidebar-bottom">

          <div className="profile-card">

            <div className="avatar">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>Owner Account</span>
            </div>

          </div>

          <button
            className="logout-btn"
            onClick={logout}
          >
            ↪ Sign Out
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-topbar">

          <div>

            <span className="eyebrow">
              DIGITALCREW / WORKSPACE
            </span>

            <h2>
              {activePage === 'overview'
                ? 'Dashboard Overview'
                : activePage === 'projects'
                ? 'Project Management'
                : editingId
                ? 'Edit Project'
                : 'Create New Project'}
            </h2>

          </div>

          <div className="topbar-right">

            <span className="online-dot">
              ● Online
            </span>

            <div className="top-avatar">
              A
            </div>

          </div>

        </header>

        <div className="dashboard-content">

          {/* OVERVIEW */}

          {activePage === 'overview' && (
            <>

              <div className="welcome-banner">

                <div>

                  <span className="eyebrow">
                    YOUR WORKSPACE
                  </span>

                  <h1>
                    Let's build something
                    <br />
                    extraordinary.
                  </h1>

                  <p>
                    Manage your portfolio and keep your projects updated.
                  </p>

                  <button
                    className="primary-btn"
                    onClick={() => setActivePage('add')}
                  >
                    + Add New Project
                  </button>

                </div>

                <div className="banner-decoration">
                  DC
                </div>

              </div>

              {/* STATS */}

              <div className="stats-grid">

                <div className="stat-card">
                  <span>Total Projects</span>
                  <h2>{projects.length}</h2>
                  <small>All portfolio projects</small>
                </div>

                <div className="stat-card">
                  <span>Recent Projects</span>
                  <h2>{projects.slice(0, 3).length}</h2>
                  <small>Latest additions</small>
                </div>

                <div className="stat-card">
                  <span>Workspace Status</span>
                  <h2 className="status-green">Active</h2>
                  <small>Everything is ready</small>
                </div>

              </div>

              {/* RECENT PROJECTS */}

              <div className="section-heading">

                <div>
                  <span className="eyebrow">
                    PORTFOLIO
                  </span>

                  <h2>Recent Projects</h2>
                </div>

                <button
                  className="text-btn"
                  onClick={() => setActivePage('projects')}
                >
                  View All →
                </button>

              </div>

              <div className="project-grid">

                {projects.slice(0, 3).map(project => (

                  <div className="project-card" key={project.id}>

                    <img
                      src={project.image_url}
                      alt={project.title}
                    />

                    <div className="project-card-body">

                      <h3>{project.title}</h3>
                      <p>{project.description}</p>

                    </div>

                  </div>

                ))}

                {projects.length === 0 && (

                  <div className="empty-state">
                    <h3>No projects yet</h3>
                    <p>
                      Start by adding your first portfolio project.
                    </p>
                  </div>

                )}

              </div>

            </>
          )}

          {/* ADD PROJECT */}

          {activePage === 'add' && (

            <section className="form-panel">

              <div className="section-heading">

                <div>

                  <span className="eyebrow">
                    PORTFOLIO MANAGEMENT
                  </span>

                  <h2>
                    {editingId ? 'Update Project' : 'Add New Project'}
                  </h2>

                  <p>
                    Fill in the details below to publish your project.
                  </p>

                </div>

              </div>

              <form
                onSubmit={saveProject}
                className="project-form"
              >

                <div className="form-group">

                  <label>Project Title *</label>

                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter project name"
                    required
                  />

                </div>

                <div className="form-group">

                  <label>Project Description</label>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe your project..."
                  />

                </div>

                <div className="form-group">

                  <label>Technologies</label>

                  <input
                    name="technologies"
                    value={form.technologies}
                    onChange={handleChange}
                    placeholder="React, JavaScript, Supabase"
                  />

                  <small>
                    Separate technologies with commas.
                  </small>

                </div>

                <div className="form-group">

                  <label>
                    Project Image {editingId ? '(Optional)' : '*'}
                  </label>

                  <input
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleChange}
                  />

                  <small>
                    Maximum image size: 5 MB.
                  </small>

                  {(form.image || form.image_url) && (

                    <img
                      className="image-preview"
                      src={
                        form.image
                          ? URL.createObjectURL(form.image)
                          : form.image_url
                      }
                      alt="Preview"
                    />

                  )}

                </div>

                <div className="form-row">

                  <div className="form-group">

                    <label>Live Project URL</label>

                    <input
                      name="live_url"
                      value={form.live_url}
                      onChange={handleChange}
                      placeholder="https://example.com"
                    />

                  </div>

                  <div className="form-group">

                    <label>GitHub URL</label>

                    <input
                      name="github_url"
                      value={form.github_url}
                      onChange={handleChange}
                      placeholder="https://github.com/..."
                    />

                  </div>

                </div>

                <div className="form-actions">

                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={saving}
                  >
                    {saving
                      ? 'Saving...'
                      : editingId
                      ? 'Update Project →'
                      : 'Publish Project →'}
                  </button>

                  {editingId && (

                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>

                  )}

                </div>

                <p className="status-message">
                  {message}
                </p>

              </form>

            </section>

          )}

          {/* ALL PROJECTS */}

          {activePage === 'projects' && (

            <>

              <div className="section-heading">

                <div>

                  <span className="eyebrow">
                    YOUR PORTFOLIO
                  </span>

                  <h2>
                    All Projects ({projects.length})
                  </h2>

                </div>

                <button
                  className="primary-btn"
                  onClick={() => {
                    cancelEdit()
                    setActivePage('add')
                  }}
                >
                  + Add Project
                </button>

              </div>

              <div className="project-grid">

                {projects.map(project => (

                  <div className="project-card" key={project.id}>

                    <img
                      src={project.image_url}
                      alt={project.title}
                    />

                    <div className="project-card-body">

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="project-actions">

                        <button
                          className="secondary-btn"
                          onClick={() => editProject(project)}
                        >
                          Edit
                        </button>

                        <button
                          className="danger-btn"
                          onClick={() => deleteProject(project)}
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

                {projects.length === 0 && (

                  <div className="empty-state">

                    <h3>No projects found</h3>

                    <p>
                      Add your first project to get started.
                    </p>

                  </div>

                )}

              </div>

            </>

          )}

          {message && (
            <p className="global-message">
              {message}
            </p>
          )}

        </div>

      </main>

    </div>
  )
}