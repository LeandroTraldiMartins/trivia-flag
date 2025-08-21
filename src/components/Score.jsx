export default function Score({ score, total, onRestart }) {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Fim de Jogo!</h2>
        <p className="mb-6">Sua pontuação: {score}/{total}</p>
        <button
          onClick={onRestart}
          className="px-6 py-3 bg-green-600 rounded-2xl hover:bg-green-700 transition"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  )
}