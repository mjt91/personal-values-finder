import { useState } from 'react'

const reflectionQuestions = [
  {
    id: 'influence',
    question: 'Think about a recent decision you made. Which of your top values influenced it most?',
  },
  {
    id: 'conflict',
    question: 'Have any of these values ever been in conflict? How did you resolve it?',
  },
  {
    id: 'living',
    question: 'Which of these values do you feel you are living most authentically right now?',
  },
  {
    id: 'aspiration',
    question: 'Which value would you like to honor more in your daily life?',
  },
]

function Reflection({ topValues, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [responses, setResponses] = useState({})
  const [currentResponse, setCurrentResponse] = useState('')

  const handleNext = () => {
    const updatedResponses = {
      ...responses,
      [reflectionQuestions[currentQuestion].id]: currentResponse,
    }
    setResponses(updatedResponses)

    if (currentQuestion < reflectionQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setCurrentResponse(updatedResponses[reflectionQuestions[currentQuestion + 1].id] || '')
    } else {
      onComplete(updatedResponses)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setResponses({
        ...responses,
        [reflectionQuestions[currentQuestion].id]: currentResponse,
      })
      setCurrentQuestion(currentQuestion - 1)
      setCurrentResponse(responses[reflectionQuestions[currentQuestion - 1].id] || '')
    }
  }

  const progress = ((currentQuestion + 1) / reflectionQuestions.length) * 100

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-100 mb-2">
            Reflect on Your Values
          </h2>
          <p className="text-lg text-gray-300 mb-4">
            Take a moment to think deeply about your top values
          </p>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-sm font-semibold text-primary-400 mb-4">
            YOUR TOP 10 VALUES
          </h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {topValues.map((value, index) => (
              <span
                key={value.id}
                className="inline-flex items-center gap-2 bg-primary-900 text-primary-200 border border-primary-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                <span className="font-semibold">{index + 1}.</span>
                {value.name}
              </span>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Question {currentQuestion + 1} of {reflectionQuestions.length}
            </label>
            <p className="text-xl text-gray-100 mb-4">
              {reflectionQuestions[currentQuestion].question}
            </p>
            <textarea
              value={currentResponse}
              onChange={(e) => setCurrentResponse(e.target.value)}
              className="w-full h-40 p-4 border-2 border-slate-600 bg-slate-900 text-gray-100 rounded-lg focus:border-primary-500 focus:outline-none resize-none placeholder-gray-500"
              placeholder="Share your thoughts..."
            />
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`
                px-6 py-3 rounded-lg font-semibold transition-colors
                ${currentQuestion === 0
                  ? 'bg-slate-700 text-gray-500 cursor-not-allowed'
                  : 'bg-slate-700 text-gray-200 hover:bg-slate-600'
                }
              `}
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              {currentQuestion < reflectionQuestions.length - 1 ? 'Next' : 'See Results'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reflection
