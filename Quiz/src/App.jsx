import { useReducer } from "react";

import "./style/base.css";
import "./style/layout.css";

import Header from "./components/Header";
import QuizForm from "./components/QuizForm";
import QuestionList from "./components/QuestionList";
import QuestionEditor from "./components/QuestionEditor";

import { initialState } from "./state/initialState";
import { reducer } from "./state/reducer";

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const quiz = state.quiz;
  const questions = state.quiz.questions;

  const selectedQuestion = questions.find(
    (q) => q.id === state.selectedQuestionId,
  );

  return (
    <div className="container">
      <div className="card">
        <Header
          onNew={() => alert("New Quiz")}
          onImport={() => alert("Import")}
          onExport={() => alert("Export")}
        />

        <QuizForm
          quiz={quiz}
          onChange={({ field, value }) =>
            dispatch({
              type: "QUIZ_UPDATE_FIELD",
              field,
              value,
            })
          }
        />

        <div className="main-grid">
          <div className="card panel">
            <QuestionList
              questions={questions}
              selectedQuestionId={state.selectedQuestionId}
              onAdd={() => dispatch({ type: "QUESTION_ADD" })}
              onSelect={(id) =>
                dispatch({
                  type: "QUESTION_SELECT",
                  id,
                })
              }
              onRemove={(id) =>
                dispatch({
                  type: "QUESTION_REMOVE",
                  id,
                })
              }
            />
          </div>

          <div className="card panel">
            <QuestionEditor
              question={selectedQuestion}
              onChange={({ id, field, value }) =>
                dispatch({
                  type: "QUESTION_UPDATE_FIELD",
                  id,
                  field,
                  value,
                })
              }
              onAddOption={(questionId) =>
                dispatch({
                  type: "OPTION_ADD",
                  questionId,
                })
              }
              onUpdateOption={({ questionId, optionId, field, value }) =>
                dispatch({
                  type: "OPTION_UPDATE_FIELD",
                  questionId,
                  optionId,
                  field,
                  value,
                })
              }
              onRemoveOption={({ questionId, optionId }) =>
                dispatch({
                  type: "OPTION_REMOVE",
                  questionId,
                  optionId,
                })
              }
              onToggleCorrectOption={({ questionId, value }) =>
                dispatch({
                  type: "TOGGLE_CORRECT_OPTION",
                  questionId,
                  value,
                })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;