import ProgressBar from "./ProgressBar";

export default function Question({
    questionNumber,
    totalQuestions,
    flag,
    options,
    handleAnswer,
    score
}) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-3 lg:p-6">
            <div className="rounded-xl shadow-2xl bg-gray-900 w-full max-w-2xl p-6 flex flex-col items-center border border-gray-800">
                <ProgressBar current={questionNumber} total={totalQuestions} />
                <div className="flex items-center justify-center aspect-square transition-all">
                    <img
                        src={flag}
                        alt="bandeira"
                        className="w-md object-cover rounded-lg"
                    />
                </div>
                <div className="grid lg:grid-cols-2 gap-2 w-full">
                    {options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAnswer(option)}
                            className="px-6 py-6 bg-gray-800 text-gray-400 font-semibold rounded-md shadow hover:bg-gray-700 hover:text-white transition-all duration-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        >
                            {option.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}