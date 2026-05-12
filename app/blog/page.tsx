import Link from 'next/link'

const posts = [
  {
    slug: 'robot-fault-detection',
    title: 'Machine Learning for Industrial Robot Fault Detection: Can AI See When a Robot Misbehaves?',
    type: 'Research Spotlight',
    date: '2025',
    desc: 'Evaluating SVM, KNN, and Random Forest on video simulations of a Fanuc welding robot — discovering that input data type matters more than model choice.',
    tag: 'Machine Learning',
    readTime: '8 min read',
    published: true,
  },
  {
    slug: 'digital-twins-supply-chain',
    title: 'Digital Twins: The Invisible Engine Driving the Next Era of Supply Chain Performance',
    type: 'Industry Research',
    date: '2025',
    desc: 'How digital twins are transforming supply chain management from reactive to predictive — with documented results across retailers, OEMs, and consumer goods companies.',
    tag: 'Supply Chain',
    readTime: '12 min read',
    published: true,
  },
  {
    slug: 'digital-twins-scr-review',
    title: 'State of the Art of Digital Twins in Improving Supply Chain Resilience',
    type: 'Research Review',
    date: '2025',
    desc: 'A critical review of Roman et al. (2025) — a systematic analysis of 179 peer-reviewed papers on how digital twins, AI, IoT, and blockchain are reshaping supply chain resilience.',
    tag: 'Research Review',
    readTime: '15 min read',
    published: true,
  },
  {
    slug: 'robotics-supply-chain',
    title: 'Iron Backbone: How Robotics Became the Quiet Engine of Supply Chain Innovation',
    type: 'Industry Research',
    date: '2025',
    desc: 'Drawing on the 2025 MHI Annual Industry Report and peer-reviewed research, this article makes the case for robotics as the foundational infrastructure of the intelligent supply chain.',
    tag: 'Robotics',
    readTime: '10 min read',
    published: true,
  },
  {
    slug: '',
    title: 'Predictive Maintenance in Industrial IoT: A Deep Learning Approach',
    type: 'Research Paper',
    date: 'Coming soon',
    desc: 'An overview of LSTM-based fault detection for rotating machinery using vibration sensor data.',
    tag: 'Deep Learning',
    readTime: '',
    published: false,
  },
  {
    slug: '',
    title: 'Agricultural Value Chains in West Africa: A Data-Driven Perspective',
    type: 'Article',
    date: 'Coming soon',
    desc: 'How data science and IoT are reshaping food supply chains from farm to market in West Africa.',
    tag: 'Agri-Analytics',
    readTime: '',
    published: false,
  },
]

const tagColors: Record<string, string> = {
  'Machine Learning': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  'Supply Chain': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  'Research Review': 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  'Robotics': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  'Deep Learning': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  'Agri-Analytics': 'text-green-400 bg-green-400/10 border-green-400/20',
}

export default function Blog() {
  const published = posts.filter(p => p.published)
  const upcoming = posts.filter(p => !p.published)

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="mb-14">
          <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-3">Writing</p>
          <h1 className="text-5xl font-extrabold mb-4">Blog and Publications</h1>
          <p className="text-gray-400 text-lg">Research notes, articles, and thoughts on AI, automation, and engineering in Africa.</p>
        </div>

        <h2 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-5">Published</h2>
        <div className="space-y-4 mb-14">
          {published.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="group block bg-gray-900/60 border border-gray-800 hover:border-cyan-500/40 p-7 rounded-2xl transition-all hover:-translate-y-0.5">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-mono px-2 py-1 rounded-full border ${tagColors[post.tag] || 'text-cyan-400 bg-cyan-400/10'}`}>{post.tag}</span>
                <span className="text-xs text-gray-600 font-mono">{post.type}</span>
                <span className="text-xs text-gray-600 ml-auto">{post.date}</span>
                {post.readTime && <span className="text-xs text-gray-600">· {post.readTime}</span>}
              </div>
              <h2 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2">{post.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{post.desc}</p>
              <p className="text-cyan-400 text-sm mt-4 font-medium">Read article →</p>
            </Link>
          ))}
        </div>

        <h2 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-5">Coming Soon</h2>
        <div className="space-y-4 opacity-60">
          {upcoming.map((post) => (
            <div key={post.title} className="bg-gray-900/40 border border-gray-800/50 p-7 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-mono px-2 py-1 rounded-full border ${tagColors[post.tag] || 'text-cyan-400 bg-cyan-400/10'}`}>{post.tag}</span>
                <span className="text-xs text-gray-600 font-mono">{post.type}</span>
                <span className="text-xs text-gray-600 ml-auto">{post.date}</span>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">{post.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{post.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
