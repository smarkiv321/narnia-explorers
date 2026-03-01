import './NarniaScore.css';

export default function NarniaScore({ score, size = 'md' }) {
  const color =
    score >= 90 ? '#a855f7' :
    score >= 70 ? '#3b82f6' :
    score >= 50 ? '#22c55e' : '#f97316';

  return (
    <div className={`narnia-score narnia-score--${size}`} style={{ borderColor: color, color }}>
      <span className="narnia-score-label">N</span>
      <span className="narnia-score-value">{score}</span>
    </div>
  );
}
