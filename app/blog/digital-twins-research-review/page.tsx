import Link from 'next/link'

export default function DigitalTwinsResearchReview() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">

      {/* Hero Banner */}
      <div className="border-b border-gray-800/60 bg-gradient-to-b from-violet-500/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6 py-16">

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-mono">
            <Link href="/blog" className="hover:text-violet-400 transition-colors">Blog</Link>
            <span>→</span>
            <span className="text-gray-400">Research Review</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {['Digital Twins', 'Supply Chain Resilience', 'Systematic Review', 'Industry 4.0', 'Blockchain'].map(tag => (
              <span key={tag} className="text-xs font-mono text-violet-400 bg-violet-400/10 border border-violet-400/20 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 tracking-tight">
            State of the Art of Digital Twins
            <span className="text-violet-400"> in Improving Supply Chain Resilience</span>
          </h1>
          <p className="text-gray-400 text-lg mb-6 italic">A Critical Research Review</p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span>📄</span>
              <span>Roman, E.-A. et al. — Logistics 2025, 9(1), 22</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🏛️</span>
              <span>National University for Science and Technology Politehnica Bucharest</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⏱️</span>
              <span>15 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🏆</span>
              <span className="text-yellow-400">Editor's Choice Article</span>
            </div>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 py-16">

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: '179', label: 'Papers Reviewed', sub: 'PRISMA 2020 methodology' },
            { value: '1913', label: 'Earliest Source', sub: 'Over a century of SCM' },
            { value: '27.93%', label: 'Digital Twin Share', sub: 'Of all articles reviewed' },
            { value: '2025', label: 'Published', sub: 'MDPI Logistics Journal' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 text-center">
              <p className="text-2xl font-extrabold text-violet-400 mb-1">{stat.value}</p>
              <p className="text-white text-sm font-semibold">{stat.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Section 1 */}
        <Section title="Introduction" icon="📖" color="violet">
          <p>
            The global supply chain is no longer a static infrastructure. It is a dynamic, interconnected
            ecosystem that must respond to an increasingly volatile world. Natural disasters, geopolitical shocks,
            pandemics, and accelerating technological change all impose new demands on supply chain management (SCM).
            Against this backdrop, the question of how to build resilient supply chains has moved from academic
            interest to strategic imperative.
          </p>
          <p className="mt-4">
            This research review examines the paper{' '}
            <em className="text-gray-200">"State of the Art of Digital Twins in Improving Supply Chain Resilience"</em>{' '}
            by Roman et al., published in MDPI Logistics in February 2025. Designated as an Editor's Choice article,
            this systematic literature review synthesizes{' '}
            <strong className="text-white">179 peer-reviewed papers</strong> spanning over a century of SCM evolution —
            from early inventory optimization models to the most advanced digital twin architectures of today.
          </p>
          <p className="mt-4">
            The paper makes an important and timely contribution: it is among the few works that examine not just
            digital twins in isolation, but their integration with artificial intelligence (AI), the Internet of
            Things (IoT), and blockchain to create a cohesive, intelligent, and resilient supply chain ecosystem.
            As the authors note, most studies focus on individual technologies without examining their combined
            impact on supply chain resilience and optimization.
          </p>
        </Section>

        {/* Section 2 */}
        <Section title="What the Paper Is About" icon="🎯" color="violet">
          <p>
            Roman et al. (2025) pursue a dual ambition: first, to trace the historical evolution of supply chain
            management from early operational research models to the emergence of Industry 4.0 technologies; and
            second, to provide a state-of-the-art review of how digital twins are currently being applied to
            enhance supply chain resilience.
          </p>
          <p className="mt-4">
            The paper is structured around eight thematic categories: early SCM foundations, algorithms evolution,
            ERP systems, internet and cloud technologies, AI and ML in supply chains, big data and IoT, blockchain,
            and digital twins. The final two categories receive the most extensive treatment, reflecting the
            explosive growth of research in these areas since approximately 2018.
          </p>
          <Callout>
            The largest single category was digital twins in SCM and resilience, representing 27.93% of all
            articles reviewed — a telling signal of where the field's intellectual energy is concentrated.
          </Callout>
          <p className="mt-4">
            The authors employed the <strong className="text-white">PRISMA 2020 framework</strong> to ensure
            reproducibility and transparency. Starting from 250 candidate articles, 179 were ultimately included
            after screening. VOSViewer was used for keyword co-occurrence mapping and CiteSpace for citation-based
            cluster analysis — both confirming that digital twin, resilience, and smart manufacturing are the
            dominant conceptual anchors of the contemporary SCM literature.
          </p>
        </Section>

        {/* Section 3 - Findings */}
        <Section title="Key Findings and Results" icon="📊" color="violet">
          <p>
            Across all thematic areas, the paper identifies a consistent directional shift: supply chain management
            is moving from reactive, efficiency-focused operations toward{' '}
            <strong className="text-white">proactive, resilience-oriented systems</strong>. This shift is enabled
            by the convergence of digital twins, AI, and blockchain — technologies that collectively address the
            three fundamental weaknesses of traditional SCM: limited visibility, slow response, and fragile
            partner coordination.
          </p>
          <p className="mt-4">
            Particularly notable is the finding that the number of articles on digital twins in SCM grew most
            sharply between 2018 and 2021, with{' '}
            <strong className="text-white">2020 alone accounting for 26 of the 179 reviewed articles</strong>.
            The authors attribute this surge to COVID-19 — which served as a massive, simultaneous stress test
            for global supply chains and generated urgent demand for tools that could simulate, predict, and
            respond to disruption at scale.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
            {[
              { icon: '👁️', title: 'Limited Visibility', desc: 'Traditional SCM lacks real-time awareness of interdependencies and vulnerabilities across the network.' },
              { icon: '🐢', title: 'Slow Response', desc: 'Manual analysis and siloed systems create delays between disruption detection and coordinated action.' },
              { icon: '🔗', title: 'Fragile Coordination', desc: 'Information asymmetry between supply chain partners amplifies the impact of disruptions.' },
            ].map(w => (
              <div key={w.title} className="bg-gray-900/60 border border-gray-800 rounded-xl p-5">
                <div className="text-2xl mb-2">{w.icon}</div>
                <h4 className="font-semibold text-white mb-1 text-sm">{w.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 4 - AI and ML */}
        <Section title="AI, Machine Learning and Predictive Analytics in SCM" icon="🧠" color="violet">
          <p>
            AI in supply chains encompasses supervised and unsupervised machine learning, deep learning, natural
            language processing, and reinforcement learning. These tools are applied across demand forecasting,
            supplier risk assessment, route optimization, warehouse automation, and quality control. The defining
            characteristic of AI-enabled SCM is its capacity to identify non-linear patterns in large, complex
            datasets — patterns that are invisible to traditional statistical methods.
          </p>
          <p className="mt-4">
            Machine learning models — including Random Forest, Support Vector Machines, neural networks, and
            gradient boosting algorithms — have proven especially effective in demand forecasting, anomaly
            detection, and remaining useful life prediction for industrial equipment. In the supply chain context,
            these models enable:
          </p>

          <div className="mt-6 space-y-3">
            {[
              { label: 'Demand Sensing', desc: 'Real-time adjustment of demand forecasts based on point-of-sale data, weather signals, economic indicators, and social media trends — far exceeding the accuracy of traditional time-series methods.' },
              { label: 'Supplier Risk Prediction', desc: 'Early identification of supplier financial distress, quality degradation, or geopolitical exposure before disruption materializes.' },
              { label: 'Inventory Optimization', desc: 'Dynamic safety stock and reorder point calculations that adapt continuously to demand variability and lead time uncertainty.' },
              { label: 'Predictive Maintenance', desc: 'Anticipating equipment failures in warehouses and logistics fleets before they cause operational disruption.' },
            ].map(item => (
              <div key={item.label} className="flex items-start gap-3 bg-gray-900/40 border border-gray-800 rounded-xl p-4">
                <span className="text-violet-400 mt-0.5 flex-shrink-0">▸</span>
                <div>
                  <span className="text-white font-semibold text-sm">{item.label}: </span>
                  <span className="text-gray-400 text-sm">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <Callout>
            The integration of predictive analytics with digital twins creates a particularly powerful combination:
            the digital twin provides the simulation environment, while ML models provide the predictive engine
            that drives scenario generation and recommendation logic.
          </Callout>
        </Section>

        {/* Section 5 - Blockchain */}
        <Section title="Blockchain Technology in Supply Chain Resilience" icon="🔐" color="violet">
          <p>
            Blockchain is a distributed ledger technology in which data is stored in cryptographically linked
            blocks across a decentralized network. No single participant controls the ledger, and once data is
            recorded, it cannot be altered without the consensus of the network. In supply chain applications,
            this creates an environment of{' '}
            <strong className="text-white">verifiable, shared truth</strong> — a foundational requirement for
            trust in multi-party, global supply networks.
          </p>
          <p className="mt-4">
            Roman et al. identify four primary pathways through which blockchain strengthens supply chain resilience:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {[
              { icon: '🔍', title: 'Provenance and Traceability', desc: 'End-to-end tracking from raw material origin to end consumer. Critical for food safety, pharmaceuticals, and luxury goods authentication.' },
              { icon: '📝', title: 'Smart Contracts', desc: 'Programmable contracts that automatically execute when predefined conditions are met, reducing transaction friction and manual verification delays.' },
              { icon: '🤝', title: 'Multi-Party Trust', desc: 'Partners share data and commit to agreements without requiring a trusted intermediary — a structural enabler of collaborative resilience.' },
              { icon: '📡', title: 'Resilience via Transparency', desc: 'Immutable supply chain events reduce information asymmetries that amplify disruption, allowing all participants to access verified data simultaneously.' },
            ].map(item => (
              <div key={item.title} className="bg-gray-900/60 border border-gray-800 rounded-xl p-5">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 6 - Digital Twins */}
        <Section title="Digital Twin Impact on Supply Chain Resilience" icon="🔮" color="violet">
          <p>
            Roman et al. treat digital twins as the apex of the SCM technology evolution they trace — the point
            at which decades of algorithmic development, data infrastructure investment, and organizational
            learning converge into a genuinely transformative capability.
          </p>
          <p className="mt-4">The paper identifies three primary mechanisms through which digital twins strengthen supply chain resilience:</p>

          <div className="mt-6 space-y-4">
            {[
              { num: '01', title: 'Visibility', desc: 'Digital twins create comprehensive, real-time representations of supply chain operations — mapping interdependencies, monitoring node performance, and flagging vulnerabilities before they escalate into failures.' },
              { num: '02', title: 'Agility', desc: 'By enabling rapid scenario simulation, digital twins allow supply chain managers to evaluate response options in minutes rather than weeks. When a disruption occurs, the twin can immediately model downstream consequences.' },
              { num: '03', title: 'Intelligent Decision-Making', desc: 'Integrated with AI, digital twins move beyond visibility and scenario testing to autonomous recommendation and, in advanced implementations, autonomous action.' },
            ].map(item => (
              <div key={item.num} className="flex items-start gap-5 bg-gray-900/60 border border-gray-800 rounded-xl p-6">
                <span className="text-3xl font-black text-violet-400/30">{item.num}</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8">
            The paper charts how each technology layer contributes to the integrated stack:
          </p>
          <div className="mt-4 bg-gray-900/60 border border-violet-500/20 rounded-2xl p-6">
            <div className="space-y-4">
              {[
                { tech: 'IoT', role: 'Provides the real-time data streams that keep the digital twin current and accurate. Without IoT, a digital twin operates on stale data and loses its predictive validity.' },
                { tech: 'AI and ML', role: 'Provides the analytical engine that transforms raw data into predictive insights and prescriptive recommendations. AI enables the twin to anticipate disruption rather than merely respond to it.' },
                { tech: 'Blockchain', role: 'Provides the trust infrastructure that allows digital twins to ingest data from multiple supply chain partners without requiring full data sharing — enabling collaborative simulation while protecting proprietary information.' },
              ].map(item => (
                <div key={item.tech} className="flex items-start gap-4">
                  <span className="text-xs font-mono text-violet-400 bg-violet-400/10 px-2 py-1 rounded whitespace-nowrap">{item.tech}</span>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.role}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Section 7 - Decentralized */}
        <Section title="Digital Twins in Decentralized Supply Chain Collaboration" icon="🌐" color="violet">
          <p>
            The most forward-looking section examines the role of digital twins in collaborative, decentralized
            supply chain networks — environments where supply chain participants are distributed, autonomous,
            and often competitors as well as partners.
          </p>
          <p className="mt-4">
            In decentralized networks, the fundamental challenge is{' '}
            <strong className="text-white">information asymmetry</strong>: each participant sees only a fragment
            of the total picture. The 2021 semiconductor shortage, which cascaded from a handful of fabrication
            facilities to affect automotive, electronics, and consumer goods manufacturers globally, is a stark
            illustration of how information gaps in decentralized networks amplify disruption.
          </p>
          <p className="mt-4">
            Digital twins address this by creating a shared virtual layer that participants can access and
            contribute to without necessarily exposing their full operational data. Using masked or synthetic
            data representations, digital twins allow partners to coordinate on demand signals, capacity
            constraints, and risk exposure while preserving commercial confidentiality.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {[
              { title: 'Shared Risk Modeling', desc: 'Partners contribute aggregated, anonymized data to a shared digital twin that models systemic risk across the network — enabling collective early warning without revealing proprietary positions.' },
              { title: 'Collaborative Inventory Optimization', desc: 'Multi-party digital twins can identify redundant safety stock across the network and recommend pooled inventory strategies that reduce total system cost.' },
              { title: 'Dynamic Supplier Substitution', desc: 'When disruption affects one supplier node, the digital twin immediately simulates the impact and identifies the optimal substitution pathway across multiple independent entities.' },
              { title: 'Decentralized Trust via Blockchain', desc: 'Combining blockchain\'s immutable ledger with digital twin simulation creates a framework where multi-party coordination occurs on the basis of verified, tamper-proof data.' },
            ].map(item => (
              <div key={item.title} className="bg-gray-900/60 border border-gray-800 hover:border-violet-500/30 rounded-xl p-5 transition-all">
                <h4 className="font-semibold text-white mb-2 text-sm">{item.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 8 - Conclusion */}
        <Section title="Conclusion and Critical Assessment" icon="🎓" color="violet">
          <p>
            Roman et al. make a significant and well-timed contribution to the SCM literature. Their systematic
            review fills an important gap: the lack of comprehensive analyses examining digital twins not in
            isolation, but in combination with the broader Industry 4.0 technology ecosystem.
          </p>
          <Callout>
            Resilience in modern supply chains is not a property of any single technology, but of the integrated
            system formed by digital twins, AI, IoT, and blockchain. Organizations investing in digital twins
            without complementary investments in AI analytics, IoT infrastructure, or blockchain-enabled partner
            coordination will capture only a fraction of the potential value.
          </Callout>
          <p className="mt-4">
            The paper is transparent about its limitations. The systematic review approach prioritizes breadth
            over depth — meaning nuanced implementation details and sector-specific applications are not always
            fully explored. Most empirical evidence for digital twin effectiveness comes from case studies and
            simulation-based research rather than large-scale longitudinal studies.
          </p>
          <p className="mt-4">
            For supply chain practitioners, the most actionable takeaway is the urgency of the technology
            integration agenda. The gap between organizations that have invested in integrated digital twin
            ecosystems and those that have not is widening — and translates directly into measurable differences
            in disruption response speed, inventory efficiency, and customer service performance.
          </p>
        </Section>

        {/* References */}
        <div className="mt-10 border-t border-gray-800 pt-8">
          <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">References</h3>
          <div className="space-y-3 text-sm text-gray-500">
            <p>Roman, E.-A., et al. (2025). <em className="text-gray-400">State of the Art of Digital Twins in Improving Supply Chain Resilience.</em> Logistics, 9(1), 22. DOI: 10.3390/logistics9010022</p>
            <p>Christopher, M., and Peck, H. (2004). <em className="text-gray-400">Building the Resilient Supply Chain.</em> International Journal of Logistics Management, 15(2), 1–13.</p>
            <p>Page, M. J., et al. (2021). <em className="text-gray-400">The PRISMA 2020 statement: An updated guideline for reporting systematic reviews.</em> BMJ, 372, n71.</p>
            <p>McKinsey and Company (2024). <em className="text-gray-400">Digital twins: The key to unlocking end-to-end supply chain growth.</em> QuantumBlack, AI by McKinsey.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">About This Review</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            A critical research review of Roman et al. (2025), written by Andoh Jeffrey Kwame as part of
            ongoing research into supply chain innovation, digital twins, and AI-driven optimization.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link href="/blog"
            className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium">
            ← Back to Blog
          </Link>
          <Link href="/contact"
            className="bg-violet-500 hover:bg-violet-400 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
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

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-6 border-l-4 border-violet-500 bg-violet-500/5 px-6 py-4 rounded-r-xl">
      <p className="text-violet-300 italic leading-relaxed">{children}</p>
    </blockquote>
  )
}
