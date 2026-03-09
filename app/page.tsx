export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">

      {/* Hero / About Me */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-bold mb-4">Hi, I'm [Your Name] 👋</h1>
        <p className="text-xl text-gray-400 mb-6">
          Machine Learning & Deep Learning Engineer. I build intelligent systems
          and turn data into insight.
        </p>
        <a href="https://github.com/YOUR_USERNAME"
           className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium">
          View My GitHub →
        </a>
      </section>

      {/* Projects */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Paste a <ProjectCard /> here for each project */}
        </div>
      </section>

    </main>
  )
}