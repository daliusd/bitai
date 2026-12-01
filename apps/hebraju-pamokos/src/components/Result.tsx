export function Result({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const ratio = total ? score / total : 0;
  const verdict = ratio === 1 ? 'Puiku – be klaidų!' : ratio >= 0.7 ? 'Gerai!' : 'Verta pakartoti.';
  return (
    <div className="result" role="status">
      <p className="result-score">
        {score} / {total}
      </p>
      <p>{verdict}</p>
      <button type="button" className="btn btn-next" onClick={onRestart}>
        Dar kartą
      </button>
    </div>
  );
}
