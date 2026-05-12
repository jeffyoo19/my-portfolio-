export default function Contact() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">
      <div className="max-w-4xl mx-auto px-6 pb-24">

        {/* Header */}
        <div className="mb-14">
          <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-3">Get in touch</p>
          <h1 className="text-5xl font-extrabold mb-4">Contact Me</h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Open to research collaborations, industry projects, consulting, or just a good conversation
            about AI and automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {[
            {
              icon: '📧',
              label: 'Email',
              value: 'atokwamena623@gmail.com',
              href: 'mailto:atokwamena623@gmail.com',
              desc: 'Best way to reach me',
            },
            {
              icon: '🐙',
              label: 'GitHub',
              value: 'github.com/jeffyoo19',
              href: 'https://github.com/jeffyoo19',
              desc: 'See my code & projects',
            },
            {
              icon: '💼',
              label: 'LinkedIn',
              value: 'linkedin.com/in/jeffrey-kwame-andoh',
              href: 'https://www.linkedin.com/in/jeffrey-kwame-andoh-7472b5260/',
              desc: 'Professional network',
            },
            {
              icon: '📍',
              label: 'Location',
              value: 'Morocco / West Africa',
              href: '#',
              desc: 'Based in Morocco',
            },
          ].map((item) => (
            <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
              className="group flex items-center gap-5 bg-gray-900/60 border border-gray-800 hover:border-cyan-500/40 p-6 rounded-2xl transition-all hover:-translate-y-0.5">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <p className="text-xs text-gray-500 font-mono mb-0.5">{item.desc}</p>
                <p className="font-semibold text-white group-hover:text-cyan-400 transition-colors">{item.label}</p>
                <p className="text-gray-400 text-sm">{item.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* About card */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 rounded-3xl p-10">
          <h2 className="text-2xl font-bold mb-4">About Me</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            I am an MSc researcher and automation engineer with deep interests in AI, machine learning, and deep learning,
            whose work connects industrial automation, predictive systems, and agricultural value chains across Morocco and West Africa.
          </p>
          <p className="text-gray-400 leading-relaxed">
            I bring hands-on experience in IoT, embedded systems, and data-driven modeling to real-world problems —
            from autonomous systems and predictive maintenance to supply chain optimization and agri-food analytics.
            My approach is simple: collect the right data, build the right model, and engineer solutions that actually work on the ground.
          </p>
        </div>

      </div>
    </main>
  )
}
