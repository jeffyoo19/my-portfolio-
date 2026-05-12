import Image from 'next/image'
import Link from 'next/link'

async function getProjects() {
  try {
    const res = await fetch(
      'https://api.github.com/users/jeffyoo19/repos?sort=updated&per_page=6',
      { next: { revalidate: 3600 } }
    )
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

const skills = [
  { label: 'Machine Learning', icon: '🧠' },
  { label: 'Deep Learning', icon: '⚡' },
  { label: 'IoT & Embedded Systems', icon: '🔌' },
  { label: 'Industrial Automation', icon: '⚙️' },
  { label: 'Predictive Maintenance', icon: '📊' },
  { label: 'Data-Driven Modeling', icon: '📈' },
  { label: 'Agri-Food Analytics', icon: '🌾' },
  { label: 'Supply Chain Optimization', icon: '🔗' },
]

export default async function Home() {
  const projects = await getProjects()

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">

      {/* HERO */}
      <section className="relative max-w-6xl mx-auto px-6 pt-28 pb-24 flex flex-col md:flex-row items-center gap-14">
        <div className="absolute top-10 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex-shrink-0">
          <div className="w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden ring-4 ring-cyan-500/30 shadow-2xl shadow-cyan-500/20">
            <Image
              src="/profile.jpeg"
              alt="Jeff!"
              width={256}
              height={256}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-cyan-500 text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            🟢 Open to learn and collaborate
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">
            MSc Researcher · Automation Engineer
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
            Hi, I'm <span className="text-cyan-400">Jeff!</span> 👋
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8">
            I connect industrial automation, predictive systems, and agricultural value chains across
            Morocco and West Africa.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <Link href="/projects" className="bg-cyan-500 px-6 py-3 rounded-xl font-bold text-black">
              View Projects →
            </Link>
            <Link href="/contact" className="border border-gray-600 px-6 py-3 rounded-xl">
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s.label} className="bg-gray-900 border px-4 py-2 rounded-lg text-sm">
              {s.icon} {s.label}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects found</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.html_url}
                target="_blank"
                className="bg-gray-900 p-6 rounded-2xl"
              >
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* BLOG */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
        <div className="space-y-4">
          {[
            {
              title: 'Machine Learning for Industrial Robot Fault Detection',
              type: 'Research Spotlight',
              date: '2025',
              href: '/blog/robot-fault-detection',
            },
            {
              title: 'Digital Twins in Supply Chains',
              type: 'Industry Research',
              date: '2025',
              href: '/blog/digital-twins-supply-chain',
            },
          ].map((post) => (
            <Link key={post.title} href={post.href} className="block p-5 bg-gray-900 rounded-xl">
              <h3>{post.title}</h3>
              <span>{post.date}</span>
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}