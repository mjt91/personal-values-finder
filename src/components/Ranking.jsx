import { useState } from 'react'

function Ranking({ selectedValues, onComplete }) {
  const [ranked, setRanked] = useState([...selectedValues])
  const [draggedItem, setDraggedItem] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggedItem(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    if (draggedItem === null || draggedItem === index) return

    const newRanked = [...ranked]
    const draggedValue = newRanked[draggedItem]
    newRanked.splice(draggedItem, 1)
    newRanked.splice(index, 0, draggedValue)
    setDraggedItem(index)
    setRanked(newRanked)
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const moveUp = (index) => {
    if (index === 0) return
    const newRanked = [...ranked]
    const temp = newRanked[index - 1]
    newRanked[index - 1] = newRanked[index]
    newRanked[index] = temp
    setRanked(newRanked)
  }

  const moveDown = (index) => {
    if (index === ranked.length - 1) return
    const newRanked = [...ranked]
    const temp = newRanked[index + 1]
    newRanked[index + 1] = newRanked[index]
    newRanked[index] = temp
    setRanked(newRanked)
  }

  return (
    <div className="min-h-screen py-12 px-4 pb-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-100 mb-2">
            Rank Your Values
          </h2>
          <p className="text-lg text-gray-300">
            Drag and drop to arrange your values from most to least important
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl p-6">
          <div className="space-y-2">
            {ranked.map((value, index) => (
              <div
                key={value.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`
                  flex items-center gap-4 p-4 rounded-lg border-2 cursor-move transition-all
                  ${draggedItem === index
                    ? 'border-primary-500 bg-primary-900 opacity-50'
                    : 'border-slate-600 bg-slate-900 hover:border-primary-600 hover:shadow-md'
                  }
                `}
              >
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-gray-100">{value.name}</h3>
                  <p className="text-sm text-gray-400">{value.description}</p>
                </div>
                <div className="flex-shrink-0 flex gap-1">
                  <button
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className={`
                      p-2 rounded transition-colors
                      ${index === 0
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-gray-300 hover:bg-slate-700'
                      }
                    `}
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveDown(index)}
                    disabled={index === ranked.length - 1}
                    className={`
                      p-2 rounded transition-colors
                      ${index === ranked.length - 1
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-gray-300 hover:bg-slate-700'
                      }
                    `}
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 shadow-lg">
          <div className="max-w-3xl mx-auto px-4 py-4 flex justify-end">
            <button
              onClick={() => onComplete(ranked)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Continue to Reflection
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Ranking
