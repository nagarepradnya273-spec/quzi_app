function QuestionCard({
  question,
  options,
  currentQuestion,
  totalQuestions,
  onAnswer,
}) {
  return (
    <div className="card">

      <h2>
        Question {currentQuestion + 1} / {totalQuestions}
      </h2>

      <h3>{question}</h3>

      {options.map((option, index) => (
        <button
          key={index}
          className="option"
          onClick={() => onAnswer(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default QuestionCard;