import { useState } from 'react'
import Welcome from './components/Welcome'
import InitialSelection from './components/InitialSelection'
import Ranking from './components/Ranking'
import Reflection from './components/Reflection'
import Results from './components/Results'

const STAGES = {
  WELCOME: 'welcome',
  INITIAL_SELECTION: 'initial_selection',
  RANKING: 'ranking',
  REFLECTION: 'reflection',
  RESULTS: 'results',
}

function App() {
  const [stage, setStage] = useState(STAGES.WELCOME)
  const [selectedValues, setSelectedValues] = useState([])
  const [rankedValues, setRankedValues] = useState([])
  const [reflections, setReflections] = useState({})

  const handleStart = () => {
    setStage(STAGES.INITIAL_SELECTION)
  }

  const handleInitialSelection = (values) => {
    setSelectedValues(values)
    setStage(STAGES.RANKING)
  }

  const handleRanking = (values) => {
    setRankedValues(values)
    setStage(STAGES.REFLECTION)
  }

  const handleReflection = (reflectionData) => {
    setReflections(reflectionData)
    setStage(STAGES.RESULTS)
  }

  const handleRestart = () => {
    setStage(STAGES.WELCOME)
    setSelectedValues([])
    setRankedValues([])
    setReflections({})
  }

  return (
    <div className="min-h-screen">
      {stage === STAGES.WELCOME && <Welcome onStart={handleStart} />}
      {stage === STAGES.INITIAL_SELECTION && (
        <InitialSelection onComplete={handleInitialSelection} />
      )}
      {stage === STAGES.RANKING && (
        <Ranking
          selectedValues={selectedValues}
          onComplete={handleRanking}
        />
      )}
      {stage === STAGES.REFLECTION && (
        <Reflection
          topValues={rankedValues.slice(0, 10)}
          onComplete={handleReflection}
        />
      )}
      {stage === STAGES.RESULTS && (
        <Results
          coreValues={rankedValues.slice(0, 5)}
          reflections={reflections}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}

export default App
