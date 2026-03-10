export default function QuestionEditor({
  question,
  onChange,
  onAddOption,
  onUpdateOption,
  onRemoveOption,
  onToggleCorrectOption,
}) {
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

      <div className="col" style={{ gap: 10 }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 className="h2">Options</h2>
          <button onClick={() => onAddOption(question.id)}>+ Add Option</button>
        </div>

        {question.options.length === 0 ? (
          <p className="muted">No options yet.</p>
        ) : (
          question.options.map((option) => (
            <div
              key={option.id}
              className="card"
              style={{ padding: 12, borderRadius: 10 }}
            >
              <div className="col" style={{ gap: 8 }}>
                <div className="col">
                  <label>Value*</label>
                  <input
                    value={option.value}
                    onChange={(e) =>
                      onUpdateOption({
                        questionId: question.id,
                        optionId: option.id,
                        field: "value",
                        value: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="col">
                  <label>Label*</label>
                  <input
                    value={option.label}
                    onChange={(e) =>
                      onUpdateOption({
                        questionId: question.id,
                        optionId: option.id,
                        field: "label",
                        value: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="col">
                  <label>Sort Order</label>
                  <input
                    type="number"
                    value={option.sortOrder}
                    onChange={(e) =>
                      onUpdateOption({
                        questionId: question.id,
                        optionId: option.id,
                        field: "sortOrder",
                        value: Number(e.target.value),
                      })
                    }
                  />
                </div>

                <div className="row" style={{ justifyContent: "space-between" }}>
                  <label className="row" style={{ gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={question.correctOptionValues.includes(option.value)}
                      onChange={() =>
                        onToggleCorrectOption({
                          questionId: question.id,
                          value: option.value,
                        })
                      }
                    />
                    Correct answer
                  </label>

                  <button
                    onClick={() =>
                      onRemoveOption({
                        questionId: question.id,
                        optionId: option.id,
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}