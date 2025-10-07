function Results({ coreValues, reflections, onRestart }) {
  const handleDownload = () => {
    const content = `MY CORE VALUES\n\n${coreValues.map((v, i) => `${i + 1}. ${v.name}\n   ${v.description}\n`).join('\n')}\n\nREFLECTIONS\n\n${Object.entries(reflections).map(([key, value]) => `${key.toUpperCase()}:\n${value}\n`).join('\n')}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'my-core-values.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-primary-900 border border-primary-700 text-primary-200 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ✨ Your Journey Complete
          </div>
          <h2 className="text-5xl font-bold text-gray-100 mb-4">
            Your Core Values
          </h2>
          <p className="text-xl text-gray-300">
            These values represent what matters most to you. Use them to guide your decisions and live authentically.
          </p>
        </div>

        <div className="grid gap-6 mb-12">
          {coreValues.map((value, index) => (
            <div
              key={value.id}
              className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-8 transform transition-all hover:scale-105"
            >
              <div className="flex items-start gap-6">
                <div className={`
                  flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white
                  ${index === 0 ? 'bg-gradient-to-br from-primary-600 to-primary-800' : 'bg-primary-700'}
                `}>
                  {index + 1}
                </div>
                <div className="flex-grow">
                  <h3 className="text-3xl font-bold text-gray-100 mb-2">
                    {value.name}
                  </h3>
                  <p className="text-lg text-gray-400 mb-4">
                    {value.description}
                  </p>
                  {index === 0 && (
                    <div className="bg-primary-900 border-l-4 border-primary-600 p-4 rounded">
                      <p className="text-sm text-primary-200">
                        <strong>Your #1 Value:</strong> This is your north star. When making important decisions, ask yourself if they align with this value.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-100 mb-4">
            What's Next?
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <span className="text-primary-400 mr-3 text-xl">•</span>
              <span>Review your values regularly to stay aligned with what matters most</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-400 mr-3 text-xl">•</span>
              <span>Use these values as a framework for making important life decisions</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-400 mr-3 text-xl">•</span>
              <span>Share your values with close friends or family to deepen understanding</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-400 mr-3 text-xl">•</span>
              <span>Revisit this exercise annually as your priorities may evolve</span>
            </li>
          </ul>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleDownload}
            className="bg-slate-800 border-2 border-primary-600 text-primary-400 hover:bg-slate-700 px-8 py-4 rounded-xl font-semibold transition-colors"
          >
            Download Results
          </button>
          <button
            onClick={onRestart}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  )
}

export default Results
