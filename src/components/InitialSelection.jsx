import { useState } from 'react'
import { coreValues } from '../data/values'

function InitialSelection({ onComplete }) {
  const [selected, setSelected] = useState([])

  const toggleValue = (value) => {
    if (selected.find(v => v.id === value.id)) {
      setSelected(selected.filter(v => v.id !== value.id))
    } else {
      setSelected([...selected, value])
    }
  }

  const handleContinue = () => {
    if (selected.length >= 5) {
      onComplete(selected)
    }
  }

  const isSelected = (value) => selected.find(v => v.id === value.id)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-100 mb-2">
            Select Your Values
          </h2>
          <p className="text-lg text-gray-300 mb-4">
            Choose the values that resonate most with you. Aim for 15-20 values.
          </p>
          <div className="inline-block bg-slate-800 border border-slate-700 rounded-lg shadow px-6 py-3">
            <span className="text-2xl font-semibold text-primary-500">
              {selected.length}
            </span>
            <span className="text-gray-300 ml-2">values selected</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {coreValues.map(value => (
            <button
              key={value.id}
              onClick={() => toggleValue(value)}
              className={`
                p-4 rounded-xl text-left transition-all transform hover:scale-105
                ${isSelected(value)
                  ? 'bg-primary-700 text-white shadow-lg border border-primary-600'
                  : 'bg-slate-800 text-gray-100 shadow hover:shadow-md border border-slate-700 hover:border-slate-600'
                }
              `}
            >
              <h3 className="font-semibold text-lg mb-1">{value.name}</h3>
              <p className={`text-sm ${isSelected(value) ? 'text-blue-200' : 'text-gray-400'}`}>
                {value.description}
              </p>
            </button>
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 shadow-lg">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <p className="text-gray-300">
              {selected.length < 5 && 'Select at least 5 values to continue'}
              {selected.length >= 5 && selected.length < 15 && 'Good start! Consider selecting a few more'}
              {selected.length >= 15 && selected.length <= 25 && 'Perfect! You can continue when ready'}
              {selected.length > 25 && 'Try to narrow down to your most important values'}
            </p>
            <button
              onClick={handleContinue}
              disabled={selected.length < 5}
              className={`
                px-8 py-3 rounded-lg font-semibold transition-colors
                ${selected.length >= 5
                  ? 'bg-primary-600 hover:bg-primary-700 text-white'
                  : 'bg-slate-700 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              Continue to Ranking
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InitialSelection
