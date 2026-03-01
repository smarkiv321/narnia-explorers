import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mockSpots, categories } from '../data/mockSpots';
import NarniaScore from '../components/NarniaScore';
import './MapPage.css';

// Fix leaflet default icon paths broken by webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function createPinIcon(color, isGhost) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:14px;height:14px;border-radius:50%;
      background:${color};
      border:2px solid #fff;
      box-shadow:0 0 ${isGhost ? '10px 4px' : '4px 2px'} ${color};
      opacity:${isGhost ? '1' : '0.9'};
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

const categoryColors = {
  abandoned: '#f97316',
  urban: '#3b82f6',
  nature: '#22c55e',
  rooftop: '#ec4899',
};

export default function MapPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();

  const filtered = activeCategory === 'all'
    ? mockSpots
    : mockSpots.filter(s => s.category === activeCategory);

  return (
    <div className="map-page">
      <div className="map-filters">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
            style={activeCategory === cat.id ? { background: cat.color, color: '#fff', borderColor: cat.color } : {}}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <MapContainer
        center={[34.05, -118.35]}
        zoom={11}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />

        {filtered.map(spot => (
          <Marker
            key={spot.id}
            position={[spot.lat, spot.lng]}
            icon={createPinIcon(
              categoryColors[spot.category] || '#a855f7',
              spot.narniaScore >= 80
            )}
          >
            <Popup className="narnia-popup">
              <div className="popup-content">
                <div className="popup-header">
                  <span className="popup-category">{spot.category}</span>
                  <NarniaScore score={spot.narniaScore} size="sm" />
                </div>
                <div className="popup-name">{spot.name}</div>
                <div className="popup-desc">{spot.description.slice(0, 80)}...</div>
                <button
                  className="popup-btn"
                  onClick={() => navigate(`/spot/${spot.id}`)}
                >
                  View Spot →
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="map-legend">
        <span className="legend-ghost">✦ ghost = Narnia Score 80+</span>
      </div>
    </div>
  );
}
