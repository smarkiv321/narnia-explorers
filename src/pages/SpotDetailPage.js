import { useParams, useNavigate } from 'react-router-dom';
import { mockSpots } from '../data/mockSpots';
import NarniaScore from '../components/NarniaScore';
import './SpotDetailPage.css';

export default function SpotDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const spot = mockSpots.find(s => s.id === Number(id));

  if (!spot) {
    return (
      <div className="detail-page">
        <div className="detail-not-found">Spot not found.</div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <button className="detail-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-hero">
        <div className="detail-hero-placeholder">
          <span>No photos yet — be the first to document this spot.</span>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-top">
          <div>
            <span className="detail-category">{spot.category.toUpperCase()}</span>
            <h1 className="detail-name">{spot.name}</h1>
          </div>
          <NarniaScore score={spot.narniaScore} size="lg" />
        </div>

        {spot.narniaScore >= 80 && (
          <div className="detail-ghost-badge">✦ High Narnia Score — almost nobody knows this place</div>
        )}

        <div className="detail-stats">
          <div className="stat">
            <span className="stat-value">{spot.visits}</span>
            <span className="stat-label">visits logged</span>
          </div>
          <div className="stat">
            <span className="stat-value">⭐ {spot.rating}</span>
            <span className="stat-label">rating</span>
          </div>
          <div className="stat">
            <span className="stat-value">🕐 {spot.bestTime.split('(')[0].trim()}</span>
            <span className="stat-label">best time</span>
          </div>
        </div>

        <section className="detail-section">
          <h2 className="detail-section-title">About</h2>
          <p className="detail-text">{spot.description}</p>
        </section>

        <section className="detail-section">
          <h2 className="detail-section-title">Access Notes</h2>
          <p className="detail-text detail-access">{spot.accessNotes}</p>
        </section>

        <section className="detail-section">
          <h2 className="detail-section-title">Tags</h2>
          <div className="detail-tags">
            {spot.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2 className="detail-section-title">Coordinates</h2>
          <div className="detail-coords">
            <span>{spot.lat.toFixed(4)}, {spot.lng.toFixed(4)}</span>
            <button
              className="coords-btn"
              onClick={() => window.open(`https://maps.google.com/?q=${spot.lat},${spot.lng}`, '_blank')}
            >
              Open in Maps →
            </button>
          </div>
        </section>

        <div className="detail-footer">
          <span className="detail-submitted">Submitted by <strong>@{spot.submittedBy}</strong></span>
          <button className="btn-visited">Mark as Visited</button>
        </div>
      </div>
    </div>
  );
}
