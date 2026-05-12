import Link from 'next/link'

export default function RobotFaultDetectionPost() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">

      {/* Hero Banner */}
      <div className="border-b border-gray-800/60 bg-gradient-to-b from-cyan-500/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6 py-16">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-mono">
            <Link href="/blog" className="hover:text-cyan-400 transition-colors">Blog</Link>
            <span>→</span>
            <span className="text-gray-400">Research Spotlight</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['Machine Learning', 'Computer Vision', 'Predictive Maintenance', 'Industrial Robotics', 'Research'].map(tag => (
              <span key={tag} className="text-xs font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 tracking-tight">
            Machine Learning for Industrial Robot Fault Detection:
            <span className="text-cyan-400"> Can AI See When a Robot Misbehaves?</span>
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-lg">✍️</span>
              <span>Andoh Jeffrey Kwame & Abedelwahed ELMOUTAOUKKIL</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🏛️</span>
              <span>CMRIA — Moroccan Centre for Robotics and AI, Casablanca</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📅</span>
              <span>2025</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">⏱️</span>
              <span>8 min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-6 py-16">

        {/* Key Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: '100%', label: 'Peak Accuracy', sub: 'Random Forest + 2D Frames' },
            { value: '2,308', label: 'Frames Processed', sub: 'Optical flow dataset' },
            { value: '3', label: 'ML Algorithms', sub: 'SVM, KNN, Random Forest' },
            { value: '€2,500/hr', label: 'Downtime Cost', sub: 'Industry benchmark' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 text-center">
              <p className="text-2xl font-extrabold text-cyan-400 mb-1">{stat.value}</p>
              <p className="text-white text-sm font-semibold">{stat.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Section: Introduction */}
        <Section title="Why This Research Matters" icon="🏭">
          <p>
            Industrial robots are at the core of modern manufacturing, logistics, and automation. A single robotic
            failure — at an estimated machine cost of <strong className="text-white">€2,500 per hour</strong> — does
            not just halt production. It cascades into warehousing disruption, emergency part procurement, and expensive
            downtime. With over <strong className="text-white">269,000 industrial robots operating in Asia</strong> alone,
            and nearly <strong className="text-white">80,000 in Europe</strong>, the stakes of poor maintenance practices
            have never been higher.
          </p>
          <p className="mt-4">
            Traditional maintenance models are largely reactive — robots are repaired after failure, or serviced on
            fixed schedules regardless of their actual condition. This study proposes something smarter: using machine
            learning (ML) to detect faults <em>before</em> they cause problems, by analyzing visual data from robot
            operations in real time.
          </p>
          <Callout>
            "The goal of predictive maintenance is to intercept anomalous behavior just in time — preserving
            availability, quality, and safety, while reducing unnecessary maintenance costs."
          </Callout>
          <p className="mt-4">
            This paper evaluates three ML algorithms — <strong className="text-white">Support Vector Machines (SVM)</strong>,{' '}
            <strong className="text-white">K-Nearest Neighbors (KNN)</strong>, and{' '}
            <strong className="text-white">Random Forest</strong> — applied to video simulations of an industrial
            welding robot. The central question: <em>can AI detect when a robot is behaving abnormally, just by watching it?</em>
          </p>
        </Section>

        {/* Section: Methodology */}
        <Section title="Methodology: Teaching AI to Watch a Robot Weld" icon="🔬">
          <p>
            The research used <strong className="text-white">RoboDK simulation software</strong> to model a{' '}
            <strong className="text-white">Fanuc ARCMate 120iB/10L</strong> — a 6-axis industrial welding robot with
            a 1,885mm reach and ±0.1mm repeatability. Three scenarios were created:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            {[
              { icon: '✅', title: 'Normal Operation', desc: 'Correct, smooth welding motion with expected trajectory and timing.' },
              { icon: '⏱️', title: 'Time Anomaly', desc: 'Irregular welding duration — the robot takes longer or shorter than expected.' },
              { icon: '🎯', title: 'Improper Targeting', desc: 'The welding tool misses its intended position on the workpiece.' },
            ].map(s => (
              <div key={s.title} className="bg-gray-900/60 border border-gray-800 rounded-xl p-5">
                <div className="text-2xl mb-2">{s.icon}</div>
                <h4 className="font-semibold text-white mb-1">{s.title}</h4>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>

          <p>
            These simulations were exported as video files. From these videos, two types of visual features were
            extracted for model training:
          </p>
          <ul className="mt-4 space-y-3">
            <Li>
              <strong className="text-white">Optical Flow Magnitudes</strong> — measuring how much motion occurs
              between frames, tracking pixel movement patterns across the video sequence.
            </Li>
            <Li>
              <strong className="text-white">Flattened 2D Frame Arrays</strong> — converting each video frame into
              a 10,000-feature pixel array, preserving full visual detail and spatial structure.
            </Li>
          </ul>
          <p className="mt-4 text-gray-400">
            A total of <strong className="text-white">2,308 optical flow frames</strong> were processed and split
            80/20 into training and test sets. All three ML algorithms were trained and evaluated on both input types,
            with <strong className="text-white">GridSearchCV</strong> used for hyperparameter tuning.
          </p>
        </Section>

        {/* Section: Results */}
        <Section title="Key Findings & Results" icon="📊">

          <h3 className="text-xl font-bold text-white mb-4">Finding 1 — Input Type Is Everything</h3>
          <p>
            The most significant discovery is that the type of input data fed to the models matters far more than
            which model is used. Flattened 2D frame arrays consistently outperformed optical flow magnitudes across
            all three algorithms — by a dramatic margin.
          </p>

          {/* Results Table */}
          <div className="my-6 rounded-2xl overflow-hidden border border-gray-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-800/80">
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Input Type</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Accuracy</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gray-900/40 border-t border-gray-800">
                  <td className="px-6 py-4 text-gray-300">Optical Flow Magnitudes</td>
                  <td className="px-6 py-4 text-yellow-400 font-bold">~78%</td>
                  <td className="px-6 py-4 text-gray-500">Across all 3 models</td>
                </tr>
                <tr className="bg-gray-900/40 border-t border-gray-800">
                  <td className="px-6 py-4 text-gray-300">Flattened 2D Frame Arrays</td>
                  <td className="px-6 py-4 text-cyan-400 font-bold">96–100%</td>
                  <td className="px-6 py-4 text-gray-500">Across all 3 models</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-bold text-white mb-4 mt-10">Finding 2 — Random Forest Dominated</h3>
          <p>
            With flattened 2D frame arrays as input, Random Forest achieved near-perfect results:{' '}
            <strong className="text-cyan-400">100% overall accuracy</strong>, with F1-scores of 0.99 for improper
            targeting and 1.00 for normal and time anomaly classes. This makes it the standout model for this type
            of visual fault detection task.
          </p>

          <h3 className="text-xl font-bold text-white mb-4 mt-10">Finding 3 — Improper Targeting Is the Hard Class</h3>
          <p>
            Across all models, time anomalies were the easiest class to detect — with F1-scores consistently above
            0.86. The harder challenge was detecting improper targeting. With optical flow input, Random Forest's
            recall for this class dropped to just <strong className="text-red-400">0.42</strong> — missing more than
            half the cases.
          </p>
          <p className="mt-4">
            However, switching to flattened 2D frames transformed this: Random Forest's F1-score for improper
            targeting jumped from <strong className="text-red-400">0.52</strong> to{' '}
            <strong className="text-cyan-400">0.99</strong> — a near-complete turnaround.
          </p>

          <Callout>
            The biggest improvement came in the hardest-to-detect class: improper targeting went from an F1-score
            of ~0.56 (optical flow) to 0.98–0.99 (flattened 2D frames) with Random Forest — a 75% relative improvement.
          </Callout>
        </Section>

        {/* Section: Interpretation */}
        <Section title="What Do These Results Mean?" icon="💡">
          <p>
            The key insight is that optical flow magnitude — while a legitimate motion analysis technique — is simply
            too compressed a signal for this problem. It captures <em>how much</em> movement is happening, but loses
            most of the spatial and visual context that makes anomalies identifiable. Flattened 2D frames, by
            preserving the full pixel structure of each frame, give the models richer visual evidence to work with.
          </p>
          <p className="mt-4">
            This finding has significant practical implications. It suggests that for video-based predictive
            maintenance of industrial robots, <strong className="text-white">raw frame data is more valuable than
            derived motion metrics</strong>. Simpler feature engineering is not always better — visual richness matters.
          </p>
          <p className="mt-4">
            From a model perspective, Random Forest's ensemble approach (combining many decision trees through
            majority voting) proves especially well-suited to this multi-class visual classification task. SVM also
            performed strongly, while KNN — despite benefiting from the richer input — struggled slightly more with
            precision on harder classes.
          </p>
        </Section>

        {/* Section: Conclusion */}
        <Section title="Conclusion" icon="🎯">
          <p>
            This research demonstrates that <strong className="text-white">standard machine learning algorithms —
            without deep learning or neural networks</strong> — can achieve near-perfect fault detection in industrial
            robots when given the right input data. The combination of simulated robot operations, computer vision
            preprocessing (OpenCV), and classical ML provides a practical, interpretable, and cost-effective pathway
            to predictive maintenance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
            {[
              { icon: '📥', text: 'Choose your input data carefully — visual richness outperforms derived motion metrics' },
              { icon: '🌲', text: 'Random Forest is the strongest classical ML model for multi-class visual fault detection' },
              { icon: '🎮', text: 'Simulation-based training (RoboDK) is a viable and scalable approach for labeled datasets' },
              { icon: '🔧', text: 'This methodology is directly extensible to other robot types, tasks, and industrial settings' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-900/60 border border-gray-800 rounded-xl p-4">
                <span className="text-xl">{item.icon}</span>
                <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Section: What's Next */}
        <Section title="What's Next?" icon="🚀">
          <p>
            Two promising directions for future research stand out. First,{' '}
            <strong className="text-white">Convolutional Neural Networks (CNNs)</strong> — purpose-built for image
            data — could extract even richer spatial features and likely push accuracy further. Second,{' '}
            <strong className="text-white">LSTM models</strong> and hybrid LSTM-CNN architectures are well-suited
            to detecting time-dependent anomalies in sequential video data — directly addressing the time anomalies
            identified in this study.
          </p>
          <p className="mt-4 text-gray-400">
            As industrial robotics continues to scale globally, and as AI tools become more accessible, research
            like this lays the groundwork for a future where robots monitor their own health — and tell us when
            something is wrong before it breaks.
          </p>
        </Section>

        {/* Footer / About */}
        <div className="mt-16 border-t border-gray-800 pt-10">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">About This Article</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              This is a synthesis blog post based on the unpublished research article:{' '}
              <em className="text-gray-300">"Machine Learning Algorithms for Fault Prediction and Condition
              Monitoring of Industrial Robots"</em> — Andoh Jeffrey Kwame & Abedelwahed ELMOUTAOUKKIL,
              CMRIA, Casablanca, Morocco.
            </p>
          </div>

          {/* Back link */}
          <div className="mt-8 flex items-center justify-between">
            <Link href="/blog"
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium">
              ← Back to Blog
            </Link>
            <Link href="/contact"
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
              Collaborate on Research →
            </Link>
          </div>
        </div>

      </article>
    </main>
  )
}

// ── Reusable sub-components ──────────────────────────────────────────────────

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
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
    <blockquote className="my-6 border-l-4 border-cyan-500 bg-cyan-500/5 px-6 py-4 rounded-r-xl">
      <p className="text-cyan-300 italic leading-relaxed">{children}</p>
    </blockquote>
  )
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-cyan-400 mt-1 flex-shrink-0">▸</span>
      <span className="text-gray-300">{children}</span>
    </li>
  )
}
