export default function QuestionList({
  questions,
  selectedQuestionId,
  onAdd,
  onSelect,
  onRemove,
}) {
  return (
    <div className="col" style={{ gap: 10 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2 className="h2">Questions</h2>
        <button onClick={onAdd}>+ Add</button>
      </div>

      <div className="list">
        {questions.map((q) => (
          <div
            key={q.id}
            className={`listItem ${q.id === selectedQuestionId ? "active" : ""}`}
            onClick={() => onSelect(q.id)}
            role="button"
            tabIndex={0}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="muted">({q.sortOrder})</span>
              <span>{q.name || <span className="muted">(Untitled)</span>}</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(q.id);
              }}
              aria-label="Remove question"
              title="Remove question"
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}