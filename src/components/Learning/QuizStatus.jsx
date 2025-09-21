import { useApp } from "../../contexts/AppContext";

function QuizStatus() {
  const { state, dispatch } = useApp();

  return (
    <div className="p-4 bg-gray-100 rounded">
      <p>Current Question: {state.quiz.currentQuestion + 1}</p>
      <p>Score: {state.quiz.score}</p>
      <p>
        Status: {state.quiz.isComplete ? "Completed 🎉" : "In Progress..."}
      </p>

      {!state.quiz.isComplete && (
        <button
          className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
          onClick={() => dispatch({ type: "NEXT_QUESTION" })}
        >
          Next Question ➡️
        </button>
      )}
    </div>
  );
}

export default QuizStatus;
