import { mockSpots } from '../data/mockSpots';
import NarniaScore from '../components/NarniaScore';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

// Mock profile data
const profile = {
  username: 'ghost_lens',
  level: 7,
  xp: 3420,
  xpToNext: 4000,
  spotsSubmitted: 4,
  spotsVisited: 23,
  trophies: [
    { id: 1, icon: '🏚', label: 'First Abandon', earned: true },
    { id: 2, icon: '💧', label: 'Waterfall Seeker', earned: true },
    { id: 3, icon: '🌆', label: 'City Ghost', earned: true },
    { id: 4, icon: '🗺', label: 'Atlas Contributor', earned: false },
    { id: 5, icon: '👻', label: 'Score 90+ Club', earned: false },
    { id: 6, icon: '🏆', label: 'Scout Status', earned: false },
  ],
};

const savedSpots = mockSpots.slice(0, 3);

export default function ProfilePage() {
  const navigate = useNavigate();
  const xpPct = Math.round((profile.xp / profile.xpToNext) * 100);

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {profile.username[0].toUpperCase()}
        </div>
        <div className="profile-info">
          <h1 className="profile-username">@{profile.username}</h1>
          <div className="profile-level">
            <span className="level-badge">Level {profile.level}</span>
            <span className="level-title">Urban Scout</span>
          </div>
        </div>
      </div>

      <div className="xp-bar-container">
        <div className="xp-bar-label">
          <span>{profile.xp} XP</span>
          <span>{profile.xpToNext} XP to Level {profile.level + 1}</span>
        </div>
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${xpPct}%` }} />
        </div>
      </div>

      <div className="profile-stats">
        <div className="pstat">
          <span className="pstat-value">{profile.spotsSubmitted}</span>
          <span className="pstat-label">Submitted</span>
        </div>
        <div className="pstat">
          <span className="pstat-value">{profile.spotsVisited}</span>
          <span className="pstat-label">Visited</span>
        </div>
        <div className="pstat">
          <span className="pstat-value">{profile.trophies.filter(t => t.earned).length}</span>
          <span className="pstat-label">Trophies</span>
        </div>
      </div>

      <section className="profile-section">
        <h2 className="profile-section-title">Trophy Case</h2>
        <div className="trophy-grid">
          {profile.trophies.map(t => (
            <div key={t.id} className={`trophy ${t.earned ? 'earned' : 'locked'}`}>
              <span className="trophy-icon">{t.icon}</span>
              <span className="trophy-label">{t.label}</span>
              {!t.earned && <span className="trophy-lock">🔒</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="profile-section">
        <h2 className="profile-section-title">Saved Spots</h2>
        <div className="saved-list">
          {savedSpots.map(spot => (
            <div
              key={spot.id}
              className="saved-card"
              onClick={() => navigate(`/spot/${spot.id}`)}
            >
              <div className="saved-info">
                <span className="saved-name">{spot.name}</span>
                <span className="saved-category">{spot.category}</span>
              </div>
              <NarniaScore score={spot.narniaScore} size="sm" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
