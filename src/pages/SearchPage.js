import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSpots, categories } from '../data/mockSpots';
import NarniaScore from '../components/NarniaScore';
import './SearchPage.css';

const sortOptions = ['Relevance', 'Narnia Score', 'Distance', 'Rating'];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('Narnia Score');
  const navigate = useNavigate();

  const filtered = mockSpots
    .filter(spot => {
      const matchesCategory = activeCategory === 'all' || spot.category === activeCategory;
      const matchesQuery =
        query.trim() === '' ||
        spot.name.toLowerCase().includes(query.toLowerCase()) ||
        spot.description.toLowerCase().includes(query.toLowerCase()) ||
        spot.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    })
    .sort((a, b) => {
      if (sortBy === 'Narnia Score') return b.narniaScore - a.narniaScore;
      if (sortBy === 'Rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="search-page">
      <div className="search-header">
        <h1 className="search-title">Search</h1>
        <input
          type="text"
          className="search-input"
          placeholder='Try "abandoned", "waterfall", "rooftop"...'
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
        <div className="search-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-chip ${activeCategory === cat.id ? 'active' : ''}`}
              style={activeCategory === cat.id ? { background: cat.color, borderColor: cat.color, color: '#fff' } : {}}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="search-sort">
          <span className="sort-label">Sort:</span>
          {sortOptions.map(opt => (
            <button
              key={opt}
              className={`sort-btn ${sortBy === opt ? 'active' : ''}`}
              onClick={() => setSortBy(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="search-results">
        {filtered.length === 0 ? (
          <div className="search-empty">No spots found. Try a different search.</div>
        ) : (
          filtered.map(spot => (
            <div
              key={spot.id}
              className="result-card"
              onClick={() => navigate(`/spot/${spot.id}`)}
            >
              <div className="result-card-left">
                <span className="result-category">{spot.category}</span>
                <span className="result-name">{spot.name}</span>
                <span className="result-desc">{spot.description.slice(0, 90)}...</span>
                <div className="result-tags">
                  {spot.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="result-tag">#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="result-card-right">
                <NarniaScore score={spot.narniaScore} size="sm" />
                <span className="result-rating">⭐ {spot.rating}</span>
                <span className="result-visits">{spot.visits} visits</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
