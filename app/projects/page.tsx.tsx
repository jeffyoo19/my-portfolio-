async function getProjects() {
  try {
    const res = await fetch('https://api.github.com/users/jeffyoo19/repos?sort=updated&per_page=12', {
      next: { revalidate: 3600 }
    })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export default async function Projects() {
  const projects = await getProjects()

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">
      <div className="max-w-6xl mx-auto px-6 pb-24">

        {/* Header */}
        <div className="mb-14">
          <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-3">Portfolio</p>
          <h1 className="text-5xl font-extrabold mb-4">Projects</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            From ML models and IoT systems to predictive analytics and autonomous systems —
            here's what I've been building.
          </p>
        </div>

        {/* GitHub Projects */}
        <h2 className="text-xl font-semibold text-gray-300 mb-6 flex items-center gap-2">
          🐙 <span>GitHub Repositories</span>
        </h2>

        {projects.length === 0 ? (
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-14 text-center">
            <p className="text-4xl mb-4">🔧</p>
            <p className="text-gray-400">Projects will appear here automatically from GitHub.</p>
            <p className="text-gray-600 text-sm mt-2">Make sure your repos are public at github.com/jeffyoo19</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {projects.map((project: any) => (
              <a key={project.id} href={project.html_url} target="_blank"
                className="group bg-gray-900/60 border border-gray-800 hover:border-cyan-500/40 p-6 rounded-2xl transition-all hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <span className="text-gray-500 group-hover:text-cyan-400 text-sm transition-colors">↗</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description || 'No description available.'}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {project.language && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                      {project.language}
                    </span>
                  )}
                  <span>⭐ {project.stargazers_count}</span>
                  <span>🍴 {project.forks_count}</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Featured / Manual Projects */}
        <h2 className="text-xl font-semibold text-gray-300 mb-6 flex items-center gap-2">
          🔬 <span>Featured Research Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Predictive Maintenance System',
              tag: 'Deep Learning · IoT',
              desc: 'LSTM-based fault detection system trained on industrial sensor time-series data. Deployed on edge hardware for real-time monitoring.',
              status: 'In Progress',
            },
            {
              title: 'Agri-Food Supply Chain Analytics',
              tag: 'ML · Data Engineering',
              desc: 'End-to-end pipeline for demand forecasting and supply chain optimization across West African agricultural markets.',
              status: 'In Progress',
            },
          ].map((p) => (
            <div key={p.title}
              className="bg-gray-900/60 border border-gray-800 hover:border-cyan-500/40 p-7 rounded-2xl transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-md">{p.tag}</span>
                <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-md">{p.status}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              <p className="text-xs text-gray-600 mt-4">📁 Add a GitHub link or image when ready</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
