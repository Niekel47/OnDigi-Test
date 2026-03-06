

import "./style/base.css";
import "./style/layout.css";

import Header from "./components/Header";
import QuizForm from "./components/QuizForm";
import QuestionList from "./components/QuestionList";
import QuestionEditor from "./components/QuestionEditor";

function App() {
  const mockQuiz = {
    name: "Frontend Fundamentals Quiz",
    description: "A short quiz to test basic frontend knowledge.",
  };

  const mockQuestions = [
    { id: "q1", sortOrder: 1, name: "What does CSS stand for?" },
    { id: "q2", sortOrder: 2, name: "Which are JavaScript data types?" },
  ];

  const selectedQuestionId = "q1";
  const selectedQuestion = mockQuestions.find(
    (q) => q.id === selectedQuestionId,
  );
  return (
    <div className="container">
      <div className="card">
        <Header
          onNew={() => alert("New Quiz")}
          onImport={() => alert("Import")}
          onExport={() => alert("Export")}
        />

        <QuizForm quiz={mockQuiz} onChange={() => {}} />

        <div className="main-grid">
          <div className="card panel">
            <QuestionList
              questions={mockQuestions}
              selectedQuestionId={selectedQuestionId}
              onAdd={() => alert("Add question")}
              onSelect={() => {}}
              onRemove={() => alert("Remove")}
            />
          </div>

          <div className="card panel">
            <QuestionEditor question={selectedQuestion} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
