export default function QuizForm({ quiz, onChange }) {
  return (
    <div className="meta">
      <div className="metaGrid">
        <div className="col">
          <label>Quiz Name*</label>
          <input
            value={quiz.name}
            placeholder="e.g. Frontend Fundamentals"
            onChange={(e) =>
              onChange({
                field: "name",
                value: e.target.value,
              })
            }
          />
        </div>

        <div className="col">
          <label>Description</label>
          <textarea
            value={quiz.description}
            placeholder="Short description..."
            onChange={(e) =>
              onChange({
                field: "description",
                value: e.target.value,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}