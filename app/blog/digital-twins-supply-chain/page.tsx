import Link from 'next/link'

export default function DigitalTwinsPost() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">

      {/* Hero Banner */}
      <div className="border-b border-gray-800/60 bg-gradient-to-b from-emerald-500/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6 py-16">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-mono">
            <Link href="/blog" className="hover:text-emerald-400 transition-colors">Blog</Link>
            <span>→</span>
            <span className="text-gray-400">Supply Chain Innovation</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['Digital Twins', 'Supply Chain', 'AI', 'Optimization', 'Industry Research'].map(tag => (
              <span key={tag} className="text-xs font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 tracking-tight">
            Digital Twins: The Invisible Engine
            <span className="text-emerald-400"> Driving the Next Era of Supply Chain Performance</span>
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-lg">✍️</span>
              <span>Andoh Jeffrey Kwame</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📚</span>
              <span>Sources: McKinsey (2024), Roman et al., Logistics 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">⏱️</span>
              <span>12 min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-6 py-16">

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: '$125B+', label: 'Market Size by 2032', sub: 'Digital twin market' },
            { value: '30-40%', label: 'Annual Growth', sub: 'Global market projection' },
            { value: '20%', label: 'Delivery Improvement', sub: 'Consumer promise fulfillment' },
            { value: '15%', label: 'Cost Reduction', sub: 'Distribution center savings' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 text-center">
              <p className="text-2xl font-extrabold text-emerald-400 mb-1">{stat.value}</p>
              <p className="text-white text-sm font-semibold">{stat.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Introduction */}
        <Section title="A Supply Chain Under Pressure" icon="🌍" color="emerald">
          <p>
            The global supply chain has never faced more simultaneous pressure. In the post-COVID-19 era, the fractures
            that crises once exposed have become permanent features of the landscape. Rising consumer expectations, with
            over <strong className="text-white">90% of US consumers</strong> now expecting two-to-three-day delivery,
            collide daily with labor shortages, unpredictable demand, constrained warehouse capacity, and macroeconomic
            volatility. Warehousing wages in the US rose by more than <strong className="text-white">30% between July
            2020 and July 2024</strong> alone (McKinsey, 2024).
          </p>
          <p className="mt-4">
            Meanwhile, the complexity of supply chain management continues to grow. As LeMay et al. (2017) define it:
            SCM is the design and coordination of a network through which organizations get, use, deliver and dispose
            of goods; acquire and distribute services; and make their offerings available to markets, customers and
            clients. This captures the full breadth of modern supply chains — not just the movement of physical goods,
            but the coordination of an entire value ecosystem.
          </p>
          <p className="mt-4">
            Against this backdrop, <strong className="text-white">digital twins</strong> have emerged as one of the
            most promising technological responses. This article explores what digital twins are, what they do, how
            they can heal a supply chain under stress, and the concrete applications being deployed today.
          </p>
        </Section>

        {/* What is a Digital Twin */}
        <Section title="What Is a Digital Twin?" icon="🔮" color="emerald">
          <p>
            A digital twin is a <strong className="text-white">virtual replica of a physical object, system, or
            process</strong> — built and continuously updated using real-world data. In supply chain contexts, a
            digital twin creates a living, dynamic model of the entire supply network: from suppliers and manufacturers
            to distribution centers, transportation lanes, and end customers.
          </p>
          <p className="mt-4">
            Unlike static dashboards or periodic reports, digital twins consume real-time data streams — from IoT
            sensors, ERP systems, warehouse management platforms, and external market signals — to continuously mirror
            the current state of physical operations. When conditions change in the real world, the digital twin
            updates instantly, allowing operators to simulate responses, test decisions, and receive prescriptive
            recommendations before acting.
          </p>
          <Callout color="emerald">
            "Digital twins empower the switch from heuristic-based supply chain management to dynamic and granular
            optimization, providing a 360-degree view of value and performance leakage." — McKinsey and Company, 2024
          </Callout>
          <p className="mt-4">
            The global market for digital twins reflects this growing importance. Market analysis projects growth of
            30 to 40% annually in the coming years, with the market potentially reaching{' '}
            <strong className="text-white">$125 to $150 billion by 2032</strong>. What distinguishes supply chain
            digital twins from earlier analytics tools is their capacity to be both <em>predictive</em> and{' '}
            <em>prescriptive</em> — they do not just tell you what is happening, they tell you what is likely to
            happen next, and what you should do about it.
          </p>
        </Section>

        {/* Self-Healing Supply Chain */}
        <Section title="How Digital Twins Could Heal the Supply Chain" icon="🔧" color="emerald">
          <p>
            The concept of a <strong className="text-white">self-healing supply chain</strong> — one that detects,
            adapts to, and recovers from disruptions autonomously — is the ultimate promise of digital twin
            technology. Supply chain resilience (SCR) is defined as the ability of a supply chain to anticipate,
            prepare for, respond to and recover from disruptions while maintaining its essential functions.
            Digital twins are making this operational reality.
          </p>

          <div className="my-8 bg-gray-900/60 border border-emerald-500/20 rounded-2xl p-7">
            <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">Real World Use Case — McKinsey 2024</p>
            <p className="text-gray-300 leading-relaxed">
              A major retailer deploys a digital twin across its fulfillment network. The system dynamically sets
              SKU-level safety stock targets for each fulfillment center, adjusting them in real time as localized
              demand patterns and seasonal signals shift. Rather than relying on fixed reorder points set quarterly,
              the twin recalculates optimal inventory positions daily — or hourly — factoring in downstream
              transportation constraints, supplier lead time variability, and promotional uplift.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { value: '20%', label: 'Better delivery promise fulfillment' },
                { value: '10%', label: 'Reduction in labor costs' },
                { value: '5%', label: 'Revenue uplift' },
              ].map(r => (
                <div key={r.label} className="text-center">
                  <p className="text-2xl font-bold text-emerald-400">{r.value}</p>
                  <p className="text-gray-400 text-xs mt-1">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Deep Dive Applications */}
        <Section title="Digital Twin Applications Across the Supply Chain" icon="📊" color="emerald">
          <p className="mb-6">
            The most powerful way to appreciate digital twins is to examine how they are deployed at each node of
            the supply chain.
          </p>

          <div className="space-y-4">
            {[
              {
                icon: '📈',
                title: 'Forecasting and Demand Planning',
                desc: 'Digital twins enable organizations to shift from static, backward-looking forecasts to dynamic, forward-looking predictions. By ingesting real-time signals — point-of-sale data, social media trends, weather patterns, economic indicators — a digital twin continuously recalibrates demand projections at the SKU and location level.',
              },
              {
                icon: '🏭',
                title: 'Sourcing, Production and Supply Optimization',
                desc: 'Digital twins connect procurement decisions with manufacturing capacity and logistics constraints. A global OEM used a digital twin to optimize outbound logistics policies, reducing freight costs and damage claims by 8%. Production planning becomes coordinated with downstream distribution decisions, rather than executed in isolation.',
              },
              {
                icon: '🗺️',
                title: 'Distribution Network and Network Design',
                desc: 'Network design decisions are among the most capital-intensive choices a supply chain organization makes. Digital twins allow these decisions to be stress-tested against hundreds of scenarios before a single dollar is committed. One retailer discovered it could resize a planned cross-dock to 50% less real estate without compromising functionality.',
              },
              {
                icon: '📦',
                title: 'Inventory Management and Positioning',
                desc: 'By optimizing days-of-supply policies weekly rather than quarterly, and balancing cost, service levels, and sustainability across the network simultaneously, organizations have achieved 10% improvements in regional distribution center utilization and 5% reductions in fulfillment costs.',
              },
              {
                icon: '🏬',
                title: 'Warehouse Management and Operations',
                desc: 'Within the four walls of distribution centers, digital twins model labor availability, equipment throughput, order profiles, and slotting configurations. This enables real-time workforce planning, predictive maintenance of equipment, and continuous layout optimization. Consumer packaged goods companies have identified 15% reductions in total distribution center costs.',
              },
            ].map(app => (
              <div key={app.title} className="bg-gray-900/60 border border-gray-800 hover:border-emerald-500/30 rounded-xl p-6 transition-all">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{app.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white mb-2">{app.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{app.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Collaborative Networks */}
        <Section title="Digital Twins in Collaborative Supply Chain Networks" icon="🔗" color="emerald">
          <p>
            Perhaps the most strategically significant application of digital twins is in{' '}
            <strong className="text-white">collaborative, decentralized supply chain networks</strong> — environments
            where multiple organizations (suppliers, manufacturers, logistics providers, retailers) must coordinate
            without a central authority controlling all decisions.
          </p>
          <p className="mt-4">
            In decentralized networks, information asymmetry is a fundamental challenge. Each participant sees only
            part of the picture. Digital twins address this by creating shared virtual environments where all parties
            can access a common operating model — without necessarily sharing proprietary data.
          </p>
          <p className="mt-4">
            Roman et al. (2025) highlight that the integration of digital twins with{' '}
            <strong className="text-white">blockchain technology</strong> amplifies this collaborative potential.
            Blockchain provides an immutable, transparent ledger of transactions and events across the network,
            while the digital twin provides the simulation and predictive layer on top. Together, they enable a
            more adaptive and robust supply chain ecosystem where trust between decentralized partners is enforced
            by code and visibility is enabled by real-time data.
          </p>
        </Section>

        {/* Resilience */}
        <Section title="Disruption, Resilience, and the Strategic Imperative" icon="⚡" color="emerald">
          <p>
            Disruptions are not anomalies in modern supply chains — they are a permanent condition. The 9/11
            attacks, Hurricane Katrina, the 2008 financial crisis, the 2011 Tohoku earthquake, and COVID-19 each
            exposed the fragility of lean, tightly optimized supply chains. Toyota's experience following the
            Tohoku disaster illustrated how just-in-time practices, while maximally efficient in stable conditions,
            created acute vulnerability when disruption hit.
          </p>
          <p className="mt-4">
            Toyota's subsequent Rescue initiative — diversifying suppliers, building geographic redundancy,
            improving sub-tier transparency — represents a manual approximation of what digital twins now automate.
            By creating a comprehensive digital representation of the supply chain, organizations can better
            understand their operations' complex interdependencies and vulnerabilities, ultimately improving
            supply chain resilience.
          </p>
          <Callout color="emerald">
            Companies will need smarter strategies to balance inventory costs, availability and lead times. Digital
            twins provide the analytical infrastructure to make those optimizations continuously, rather than
            periodically — turning resilience from a reactive posture into a proactive competitive advantage.
          </Callout>
        </Section>

        {/* Conclusion */}
        <Section title="Conclusion: The Invisible Engine" icon="🎯" color="emerald">
          <p>
            Digital twins are not a single product or a point solution. They are an{' '}
            <strong className="text-white">architectural shift</strong> — a new way of operating that replaces
            static, siloed, heuristic decision-making with dynamic, integrated, data-driven optimization.
            End-to-end supply chain optimization requires more than just implementing technology; it also requires
            a mindset shift at the leadership level and throughout the organization (McKinsey, 2024).
          </p>
          <p className="mt-4">
            For supply chain professionals and organizations, the question is no longer whether digital twins are
            relevant. The global digital twin market growing at 30 to 40% annually, the documented results across
            retailers, OEMs, and consumer goods companies, and the strategic imperative to build resilient supply
            chains all converge on a single answer: this technology is becoming the invisible engine behind
            competitive supply chain performance.
          </p>
          <p className="mt-4 text-gray-400">
            The organizations that move first — building the data infrastructure, the cross-functional talent, and
            the cultural commitment to data-driven decisioning — will be the ones best positioned to navigate
            whatever the next disruption brings. Because as history makes abundantly clear, there will always be
            a next disruption.
          </p>
        </Section>

        {/* References */}
        <div className="mt-10 border-t border-gray-800 pt-8">
          <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">References</h3>
          <div className="space-y-3 text-sm text-gray-500">
            <p>McKinsey and Company (2024). <em className="text-gray-400">Digital twins: The key to unlocking end-to-end supply chain growth.</em> QuantumBlack, AI by McKinsey and McKinsey Operations Practice.</p>
            <p>Roman, E.-A., et al. (2025). <em className="text-gray-400">State of the Art of Digital Twins in Improving Supply Chain Resilience.</em> Logistics, 9(1), 22. DOI: 10.3390/logistics9010022</p>
            <p>LeMay, S., et al. (2017). <em className="text-gray-400">Supply chain management: The elusive concept and definition.</em> International Journal of Logistics Management, 28(4). (As cited in Roman et al., 2025)</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">About This Article</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            A synthesis blog post based on industry research from McKinsey and Company (2024) and Roman et al.,
            Logistics 2025. Written by Andoh Jeffrey Kwame as part of ongoing research into supply chain
            innovation and AI-driven optimization.
          </p>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Link href="/blog"
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors text-sm font-medium">
            ← Back to Blog
          </Link>
          <Link href="/contact"
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
            Discuss This Research →
          </Link>
        </div>

      </article>
    </main>
  )
}

function Section({ title, icon, color, children }: { title: string; icon: string; color: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        {title}
      </h2>
      <div className="text-gray-300 leading-relaxed text-[1.05rem]">
        {children}
      </div>
    </section>
  )
}

function Callout({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <blockquote className="my-6 border-l-4 border-emerald-500 bg-emerald-500/5 px-6 py-4 rounded-r-xl">
      <p className="text-emerald-300 italic leading-relaxed">{children}</p>
    </blockquote>
  )
}
