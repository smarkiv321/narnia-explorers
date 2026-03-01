import { useState } from 'react';
import './SubmitPage.css';

const categoryOptions = ['abandoned', 'urban', 'nature', 'rooftop', 'other'];

export default function SubmitPage() {
  const [form, setForm] = useState({
    name: '',
    category: '',
    lat: '',
    lng: '',
    description: '',
    accessNotes: '',
    photo: null,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(prev => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: wire to backend API
    console.log('Submitting spot:', form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="submit-page">
        <div className="submit-success">
          <div className="success-icon">✦</div>
          <h2>Spot Submitted!</h2>
          <p>Your spot is under community review. Once approved, it will appear on the map.</p>
          <button className="btn-primary" onClick={() => setSubmitted(false)}>Submit Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-page">
      <h1 className="submit-title">Submit a Spot</h1>
      <p className="submit-subtitle">Found somewhere worth finding? Add it to the atlas.</p>

      <form className="submit-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Spot Name *</label>
          <input
            type="text"
            name="name"
            className="form-input"
            placeholder="e.g. Hidden Bunker on East Cliffs"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category *</label>
          <div className="category-grid">
            {categoryOptions.map(cat => (
              <button
                key={cat}
                type="button"
                className={`category-option ${form.category === cat ? 'active' : ''}`}
                onClick={() => setForm(prev => ({ ...prev, category: cat }))}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Latitude *</label>
            <input
              type="number"
              name="lat"
              className="form-input"
              placeholder="e.g. 34.0522"
              step="any"
              value={form.lat}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Longitude *</label>
            <input
              type="number"
              name="lng"
              className="form-input"
              placeholder="e.g. -118.2437"
              step="any"
              value={form.lng}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description *</label>
          <textarea
            name="description"
            className="form-input form-textarea"
            placeholder="What makes this place worth finding? Be specific."
            value={form.description}
            onChange={handleChange}
            required
            rows={4}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Access Notes</label>
          <textarea
            name="accessNotes"
            className="form-input form-textarea"
            placeholder="How do you get there? Any hazards or legal notes?"
            value={form.accessNotes}
            onChange={handleChange}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Photo Proof *</label>
          <div className="photo-upload">
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              className="photo-input"
              id="photo-input"
              required
            />
            <label htmlFor="photo-input" className="photo-label">
              {form.photo ? `✓ ${form.photo.name}` : '+ Upload a photo'}
            </label>
          </div>
          <p className="form-hint">At least one photo required for review.</p>
        </div>

        <button
          type="submit"
          className="btn-primary btn-submit"
          disabled={!form.name || !form.category || !form.lat || !form.lng || !form.description || !form.photo}
        >
          Submit for Review →
        </button>
      </form>
    </div>
  );
}
