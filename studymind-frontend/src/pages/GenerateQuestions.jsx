const questions = [
  "What is Machine Learning?",
  "Explain Neural Networks.",
  "What is Overfitting?"
];

function GenerateQuestions() {

  return (
    <div>
      <h2>Generated Questions</h2>

      {questions.map((q, index) => (
        <div key={index}>
          <p>{q}</p>
        </div>
      ))}
    </div>
  );
}

export default GenerateQuestions;