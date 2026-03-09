export default function QuestionEditor({ question, onChange }) {
  if (!question) {
    return (
      <div className="col">
        <h2 className="h2">Question Editor</h2>
        <p className="muted">Select a question on the left to edit.</p>
      </div>
    );
  }

  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2 className="h2">Question Editor</h2>
        <span className="badge">Selected: ({question.sortOrder})</span>
      </div>

      <div className="col">
        <label>Name*</label>
        <input
          value={question.name}
          onChange={(e) =>
            onChange({
              id: question.id,
              field: "name",
              value: e.target.value,
            })
          }
        />
      </div>

      <div className="col">
        <label>Description</label>
        <textarea
          value={question.description}
          onChange={(e) =>
            onChange({
              id: question.id,
              field: "description",
              value: e.target.value,
            })
          }
        />
      </div>

      <div className="col">
        <label>Sort Order</label>
        <input
          type="number"
          value={question.sortOrder}
          onChange={(e) =>
            onChange({
              id: question.id,
              field: "sortOrder",
              value: Number(e.target.value),
            })
          }
        />
      </div>

      <div className="col">
        <h2 className="h2">Options</h2>
      </div>

      <div className="col">
        <h2 className="h2">Correct answers</h2>
      </div>
    </div>
  );
}