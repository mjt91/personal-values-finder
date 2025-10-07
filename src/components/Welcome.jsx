function Welcome({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-100 mb-4">
            Discover Your Core Values
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Understanding your personal values helps guide decisions, set goals, and live authentically.
          </p>
        </div>

        <div className="bg-slate-800 rounded-2xl shadow-xl p-8 mb-8 border border-slate-700">
          <h2 className="text-2xl font-semibold text-gray-100 mb-4">
            How it works:
          </h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-100">Initial Selection</h3>
                <p className="text-gray-400">
                  Browse 57 values and select those that resonate with you (aim for 15-20)
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-100">Rank Your Values</h3>
                <p className="text-gray-400">
                  Arrange your selected values in order of importance
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-100">Reflect</h3>
                <p className="text-gray-400">
                  Answer questions about your top values to validate your choices
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-100">Discover</h3>
                <p className="text-gray-400">
                  Receive your top 5 core values with personalized insights
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onStart}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-12 py-4 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
          >
            Begin Your Journey
          </button>
          <p className="text-gray-400 mt-4 text-sm">
            Takes approximately 10-15 minutes
          </p>
        </div>
      </div>
    </div>
  )
}

export default Welcome
