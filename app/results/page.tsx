export default function Results() {
  const results = [
    {
      title: 'Predictive Maintenance Model Performance',
      tag: 'Deep Learning',
      desc: 'Confusion matrix, accuracy curves, and F1 scores from LSTM model trained on industrial vibration data.',
      placeholder: 'results/predictive-maintenance.png',
    },
    {
      title: 'Supply Chain Demand Forecast',
      tag: 'ML · Time Series',
      desc: 'ARIMA vs LSTM forecast comparison on agricultural commodity prices in West Africa.',
      placeholder: 'results/supply-chain.png',
    },
    {
      title: 'Autonomous Navigation Simulation',
      tag: 'Robotics · Control',
      desc: 'Path planning and obstacle avoidance simulation results from autonomous ground vehicle tests.',
      placeholder: 'results/autonomous-nav.png',
    },
    {
      title: 'IoT Sensor Data Dashboard',
      tag: 'IoT · Embedded',
      desc: 'Real-time visualization of temperature, pressure, and vibration sensor readings from industrial equipment.',
      placeholder: 'results/iot-dashboard.png',
    },
    {
      title: 'Crop Yield Prediction Accuracy',
      tag: 'Agri-Analytics',
      desc: 'Random Forest model predictions vs actual yield data across three growing seasons.',
      placeholder: 'results/crop-yield.png',
    },
    {
      title: 'Anomaly Detection in Power Systems',
      tag: 'Signal Processing',
      desc: 'Autoencoder-based anomaly detection on power consumption signals from manufacturing plants.',
      placeholder: 'results/anomaly-detection.png',
    },
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white pt-28">
      <div className="max-w-6xl mx-auto px-6 pb-24">

        {/* Header */}
        <div className="mb-14">
          <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-3">Outputs</p>
          <h1 className="text-5xl font-extrabold mb-4">Research & Results</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Model outputs, simulation results, visualizations, and performance metrics from my research and projects.
          </p>
        </div>

        {/* How to add images banner */}
        <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-2xl p-5 mb-12 flex items-start gap-4">
          <span className="text-2xl">📁</span>
          <div>
            <p className="text-cyan-400 font-medium text-sm">How to add your result images</p>
            <p className="text-gray-400 text-sm mt-1">
              Save your charts, plots, and screenshots from Jupyter/Colab, then place them in{' '}
              <code className="text-cyan-300 bg-gray-800 px-1.5 py-0.5 rounded text-xs">public/results/</code>{' '}
              inside your project folder. They'll appear here automatically.
            </p>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item) => (
            <div key={item.title}
              className="bg-gray-900/60 border border-gray-800 hover:border-cyan-500/40 rounded-2xl overflow-hidden transition-all hover:-translate-y-1 group">

              {/* Image placeholder */}
              <div className="bg-gray-800/60 h-48 flex flex-col items-center justify-center gap-2 border-b border-gray-700/50">
                <span className="text-4xl opacity-30">📊</span>
                <p className="text-gray-600 text-xs font-mono">/public/{item.placeholder}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-md">
                  {item.tag}
                </span>
                <h3 className="font-semibold text-white mt-3 mb-2 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
