import { useState, useEffect } from "react"
import { getCountries } from "./services/api"
import Score from "./components/Score"
import Question from "./components/Question"
import { BounceLoader } from "react-spinners";

export default function App() {
  const [gameStarted, setGameStarted] = useState(false)
  const [countries, setCountries] = useState([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [options, setOptions] = useState([])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  useEffect(() => {
    if (gameStarted) {
      fetchGameCountries()
    }
  }, [gameStarted])

  async function fetchGameCountries() {
    try {
      const data = await getCountries(10) // get 10 random countries
      setCountries(data)
      setQuestionIndex(0)
      setScore(0)
      setGameOver(false)
    } catch (error) {
      // handle error (optional)
      setCountries([])
    }
  }

  function generateOptions(correctCountry) {
    // Pick 3 random countries (excluding the correct one)
    const incorrect = countries.filter(c => c.name !== correctCountry.name)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
    const allOptions = [...incorrect, correctCountry].sort(() => Math.random() - 0.5)
    setOptions(allOptions)
  }

  useEffect(() => {
    if (countries.length > 0 && questionIndex < countries.length) {
      generateOptions(countries[questionIndex])
    }
  }, [countries, questionIndex])

  function handleAnswer(option) {
    if (option.name === countries[questionIndex].name) {
      setScore(score + 1)
    }

    if (questionIndex + 1 < countries.length) {
      setQuestionIndex(questionIndex + 1)
    } else {
      setGameOver(true)
    }
  }

  if (!gameStarted) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-6">Trivia de Bandeiras</h1>
          
          <button
            onClick={() => setGameStarted(true)}
            className="px-6 py-3 w-30 bg-blue-600 rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Jogar
          </button>
        </div>
      </div>
    )
  }

  if (gameOver) {
    return (
      <Score score={score} total={countries.length} onRestart={fetchGameCountries} />
    )
  }

  const current = countries[questionIndex]

  if (!current || !current.flag) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <BounceLoader
          color={"#ffffff"}
          loading={true}
          size={150}
          speedMultiplier={1}
        />
      </div>
    )
  }

  return (
    <Question
      questionNumber={questionIndex + 1}
      totalQuestions={countries.length}
      flag={current.flag}
      options={options}
      score={score}
      handleAnswer={handleAnswer}
    />
  )
}