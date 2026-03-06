export default function Header({ onNew, onImport, onExport }) {
  return (
    <div className="header">
      <div className="row" style={{ gap: 10 }}>
        <div className="badge">Quiz Editor</div>
        <h1 className="h1">OnDigi Assessment</h1>
      </div>

      <div className="actions">
        <button onClick={onNew}>New Quiz</button>
        <button onClick={onImport}>Import</button>
        <button className="primary" onClick={onExport}>
          Export
        </button>
      </div>
    </div>
  );
}