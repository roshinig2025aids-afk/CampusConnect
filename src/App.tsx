
import { useEffect, useState } from 'react'
import './App.css'

type Opportunity = {
  id: number
  title: string
  company: string
  category: string
  location: string
  type: string
  description: string
  color: string
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'TechNova',
    category: 'Internship',
    location: 'Remote',
    type: 'Internship',
    description: 'Work with React and modern web technologies.',
    color: 'purple',
  },
  {
    id: 2,
    title: 'Python Developer',
    company: 'CodeSphere',
    category: 'Internship',
    location: 'Chennai',
    type: 'Internship',
    description: 'Build Python applications and solve coding problems.',
    color: 'blue',
  },
  {
    id: 3,
    title: 'AI Innovation Challenge',
    company: 'FutureLabs',
    category: 'Hackathon',
    location: 'Online',
    type: 'Hackathon',
    description: 'Showcase your artificial intelligence project ideas.',
    color: 'orange',
  },
  {
    id: 4,
    title: 'Data Science Workshop',
    company: 'LearnHub',
    category: 'Workshop',
    location: 'Online',
    type: 'Workshop',
    description: 'Learn the fundamentals of data science.',
    color: 'green',
  },
  {
    id: 5,
    title: 'Junior Software Developer',
    company: 'PixelWorks',
    category: 'Job',
    location: 'Bengaluru',
    type: 'Job',
    description: 'Explore software development with an experienced team.',
    color: 'pink',
  },
]

function getSavedIds(key: string): number[] {
  try {
    const data = localStorage.getItem(key)

    if (!data) return []

    const parsed: unknown = JSON.parse(data)

    if (
      Array.isArray(parsed) &&
      parsed.every((id) => typeof id === 'number')
    ) {
      return parsed
    }

    return []
  } catch {
    return []
  }
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const [bookmarks, setBookmarks] = useState<number[]>(
    () => getSavedIds('campusconnect-bookmarks'),
  )

  const [applied, setApplied] = useState<number[]>(
    () => getSavedIds('campusconnect-applications'),
  )

  const [trackerFilter, setTrackerFilter] = useState('All')

  // Save bookmarks in browser storage
  useEffect(() => {
    localStorage.setItem(
      'campusconnect-bookmarks',
      JSON.stringify(bookmarks),
    )
  }, [bookmarks])

  // Save applications in browser storage
  useEffect(() => {
    localStorage.setItem(
      'campusconnect-applications',
      JSON.stringify(applied),
    )
  }, [applied])

  const filteredOpportunities = opportunities.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || item.category === category

    const matchesBookmark =
      activePage !== 'Saved' || bookmarks.includes(item.id)

    return matchesSearch && matchesCategory && matchesBookmark
  })

  const toggleBookmark = (id: number) => {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const applyOpportunity = (id: number) => {
    setApplied((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    )
  }

  const pageItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Explore', icon: '⌕' },
    { name: 'Saved', icon: '♡' },
    { name: 'Applications', icon: '▤' },
  ]

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>CampusConnect</span>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="navigation">
          {pageItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => {
                setActivePage(item.name)
                setSearch('')
                setCategory('All')
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <strong>Keep growing!</strong>
            <p>Discover new opportunities and build your future.</p>
          </div>

          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Student</strong>
              <small>Campus Member</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Pages / {activePage}</span>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>Student Portal</span>
            <div className="top-avatar">S</div>
          </div>
        </header>

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">
                  YOUR FUTURE STARTS HERE
                </span>

                <h1>Welcome to CampusConnect!</h1>

                <p>
                  Discover opportunities, develop your skills, and take
                  the next step in your career.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setActivePage('Explore')}
                >
                  Explore Opportunities →
                </button>
              </div>

              <div className="banner-art">🎓</div>
              <div className="banner-decoration decoration-one"></div>
              <div className="banner-decoration decoration-two"></div>
            </section>

            <section className="stats-grid">
              <StatCard
                icon="✧"
                label="Available Opportunities"
                value={opportunities.length.toString()}
                color="purple"
              />

              <StatCard
                icon="♡"
                label="Saved Opportunities"
                value={bookmarks.length.toString()}
                color="pink"
              />

              <StatCard
                icon="▤"
                label="Applications Sent"
                value={applied.length.toString()}
                color="blue"
              />

              <StatCard
                icon="✓"
                label="Categories"
                value="4"
                color="green"
              />
            </section>

            <section className="section-heading">
              <div>
                <h2>Recommended Opportunities</h2>
                <p>Explore opportunities selected for students.</p>
              </div>

              <button
                className="text-button"
                onClick={() => setActivePage('Explore')}
              >
                View all →
              </button>
            </section>

            <div className="opportunity-grid">
              {opportunities.slice(0, 3).map((item) => (
                <OpportunityCard
                  key={item.id}
                  item={item}
                  saved={bookmarks.includes(item.id)}
                  isApplied={applied.includes(item.id)}
                  onBookmark={toggleBookmark}
                  onApply={applyOpportunity}
                />
              ))}
            </div>
          </>
        )}

        {activePage === 'Explore' && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Explore Opportunities</h2>
                <p>Find internships, jobs, hackathons and workshops.</p>
              </div>
            </div>

            <SearchBar search={search} setSearch={setSearch} />

            <div className="filter-row">
              {['All', 'Internship', 'Job', 'Hackathon', 'Workshop'].map(
                (item) => (
                  <button
                    key={item}
                    className={`filter-chip ${category === item ? 'selected' : ''}`}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ),
              )}
            </div>

            <div className="opportunity-grid">
              {filteredOpportunities.map((item) => (
                <OpportunityCard
                  key={item.id}
                  item={item}
                  saved={bookmarks.includes(item.id)}
                  isApplied={applied.includes(item.id)}
                  onBookmark={toggleBookmark}
                  onApply={applyOpportunity}
                />
              ))}
            </div>

            {filteredOpportunities.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>
                <h3>No opportunities found</h3>
                <p>Try a different search or category.</p>
              </div>
            )}
          </section>
        )}

        {activePage === 'Saved' && (
          <section className="page-section">
            <h2>Saved Opportunities</h2>

            <p className="section-description">
              Your bookmarked opportunities are collected here.
            </p>

            <div className="opportunity-grid">
              {filteredOpportunities.map((item) => (
                <OpportunityCard
                  key={item.id}
                  item={item}
                  saved={true}
                  isApplied={applied.includes(item.id)}
                  onBookmark={toggleBookmark}
                  onApply={applyOpportunity}
                />
              ))}
            </div>

            {filteredOpportunities.length === 0 && (
              <div className="empty-state">
                <span>♡</span>
                <h3>No saved opportunities yet</h3>
                <p>Explore opportunities and bookmark your favourites.</p>

                <button
                  className="primary-button"
                  onClick={() => setActivePage('Explore')}
                >
                  Explore now
                </button>
              </div>
            )}
          </section>
        )}

        {activePage === 'Applications' && (
          <section className="page-section">
            <h2>Application Tracker</h2>

            <p className="section-description">
              Keep track of the opportunities you have applied for.
            </p>

            <div className="filter-row">
              {['All', 'Applied'].map((item) => (
                <button
                  key={item}
                  className={`filter-chip ${trackerFilter === item ? 'selected' : ''}`}
                  onClick={() => setTrackerFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="tracker-list">
              {opportunities
                .filter(
                  (item) =>
                    applied.includes(item.id) &&
                    (trackerFilter === 'All' ||
                      trackerFilter === 'Applied'),
                )
                .map((item) => (
                  <div className="tracker-item" key={item.id}>
                    <div className={`company-icon ${item.color}`}>
                      {item.company.charAt(0)}
                    </div>

                    <div className="tracker-info">
                      <strong>{item.title}</strong>
                      <span>{item.company}</span>
                    </div>

                    <span className="application-status">Applied</span>
                  </div>
                ))}

              {applied.length === 0 && (
                <div className="empty-state">
                  <span>▤</span>
                  <h3>No applications yet</h3>
                  <p>Apply to an opportunity to see it here.</p>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage('Explore')}
                  >
                    Find opportunities
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        <footer className="footer">
          © 2026 CampusConnect. Built for student success.
        </footer>
      </main>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: string
  label: string
  value: string
  color: string
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>

      <div>
        <p>{label}</p>
        <h3>{value}</h3>
      </div>
    </div>
  )
}

function SearchBar({
  search,
  setSearch,
}: {
  search: string
  setSearch: (value: string) => void
}) {
  return (
    <div className="search-box">
      <span>⌕</span>

      <input
        type="text"
        placeholder="Search by opportunity or company..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </div>
  )
}

function OpportunityCard({
  item,
  saved,
  isApplied,
  onBookmark,
  onApply,
}: {
  item: Opportunity
  saved: boolean
  isApplied: boolean
  onBookmark: (id: number) => void
  onApply: (id: number) => void
}) {
  return (
    <article className="opportunity-card">
      <div className="card-top">
        <div className={`company-icon ${item.color}`}>
          {item.company.charAt(0)}
        </div>

        <button
          className={`bookmark-button ${saved ? 'bookmarked' : ''}`}
          onClick={() => onBookmark(item.id)}
          aria-label={saved ? 'Remove bookmark' : 'Save opportunity'}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      <span className="category-label">{item.category}</span>

      <h3>{item.title}</h3>

      <strong className="company-name">{item.company}</strong>

      <p className="opportunity-description">{item.description}</p>

      <div className="card-location">
        <span>⌖</span> {item.location}
      </div>

      <div className="card-bottom">
        <span className="type-label">{item.type}</span>

        <button
          className={`apply-button ${isApplied ? 'applied' : ''}`}
          disabled={isApplied}
          onClick={() => onApply(item.id)}
        >
          {isApplied ? 'Applied ✓' : 'Apply now →'}
        </button>
      </div>
    </article>
  )
}

export default App
