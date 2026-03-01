const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];

// OSM tag → Narnia category
function getCategory(tags) {
  if (tags.waterway === 'waterfall' || tags.natural === 'cave_entrance' || tags.natural === 'spring') return 'nature';
  if (tags.tourism === 'viewpoint') return 'nature';
  if (tags.historic === 'bunker' || tags.historic === 'fort' || tags.military) return 'urban';
  return 'abandoned';
}

// Deterministic Narnia Score from OSM ID + tags
function calcNarniaScore(osmId, tags) {
  const hash = ((osmId * 2654435761) >>> 0) % 30; // 0–29
  let score = 65 + hash;
  if (tags.wikidata || tags.wikipedia) score -= 18; // well-known = less underground
  if (tags.tourism === 'viewpoint') score -= 8;
  if (tags.waterway === 'waterfall' || tags.natural === 'cave_entrance') score += 6;
  if (tags['abandoned'] === 'yes' || tags['building'] === 'abandoned') score += 4;
  return Math.max(30, Math.min(99, score));
}

function buildDescription(tags) {
  if (tags.description) return tags.description;
  if (tags.note) return tags.note;
  const parts = [];
  if (tags.historic) parts.push(`Historic site: ${tags.historic.replace(/_/g, ' ')}`);
  if (tags.waterway) parts.push(`Natural feature: ${tags.waterway.replace(/_/g, ' ')}`);
  if (tags.natural) parts.push(`Natural feature: ${tags.natural.replace(/_/g, ' ')}`);
  if (tags.abandoned === 'yes') parts.push('Abandoned structure');
  if (tags.building === 'abandoned') parts.push('Abandoned building');
  if (tags.disused) parts.push('Disused facility');
  if (tags.operator) parts.push(`Former operator: ${tags.operator}`);
  if (tags['start_date']) parts.push(`Established: ${tags['start_date']}`);
  return parts.length > 0 ? parts.join('. ') + '.' : 'Undocumented location — community details welcome.';
}

function normalizeElement(el) {
  const lat = el.type === 'node' ? el.lat : el.center?.lat;
  const lng = el.type === 'node' ? el.lon : el.center?.lon;
  if (!lat || !lng) return null;

  const tags = el.tags || {};
  const name = tags.name || tags['name:en'] || 'Unnamed Spot';
  const category = getCategory(tags);
  const narniaScore = calcNarniaScore(el.id, tags);

  return {
    id: `osm-${el.type}-${el.id}`,
    name,
    category,
    lat,
    lng,
    narniaScore,
    description: buildDescription(tags),
    accessNotes: tags.access ? `Access: ${tags.access}` : 'No access info available. Explore responsibly.',
    photos: [],
    submittedBy: 'OpenStreetMap',
    visits: 0,
    rating: null,
    bestTime: 'Unknown',
    tags: Object.entries(tags)
      .filter(([k]) => ['historic', 'waterway', 'natural', 'abandoned', 'tourism', 'landuse', 'building'].includes(k))
      .map(([k, v]) => `${k}=${v}`),
    source: 'osm',
  };
}

export async function fetchOverpassSpots(lat, lng, radiusMeters = 15000) {
  const query = `
[out:json][timeout:30];
(
  node["abandoned"="yes"](around:${radiusMeters},${lat},${lng});
  node["building"="abandoned"](around:${radiusMeters},${lat},${lng});
  node["historic"="ruins"](around:${radiusMeters},${lat},${lng});
  node["historic"="bunker"](around:${radiusMeters},${lat},${lng});
  node["historic"="fort"](around:${radiusMeters},${lat},${lng});
  node["historic"="archaeological_site"](around:${radiusMeters},${lat},${lng});
  node["waterway"="waterfall"](around:${radiusMeters},${lat},${lng});
  node["natural"="cave_entrance"](around:${radiusMeters},${lat},${lng});
  node["natural"="spring"](around:${radiusMeters},${lat},${lng});
  node["tourism"="viewpoint"](around:${radiusMeters},${lat},${lng});
  way["abandoned"="yes"](around:${radiusMeters},${lat},${lng});
  way["building"="abandoned"](around:${radiusMeters},${lat},${lng});
  way["historic"="ruins"](around:${radiusMeters},${lat},${lng});
  way["historic"="bunker"](around:${radiusMeters},${lat},${lng});
  way["historic"="fort"](around:${radiusMeters},${lat},${lng});
  way["landuse"="brownfield"](around:${radiusMeters},${lat},${lng});
);
out center tags;
  `.trim();

  const body = `data=${encodeURIComponent(query)}`;
  const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };

  for (const url of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(url, { method: 'POST', headers, body });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      return json.elements.map(normalizeElement).filter(Boolean);
    } catch (err) {
      console.warn(`Overpass endpoint failed (${url}):`, err.message);
    }
  }

  throw new Error('All Overpass endpoints failed. Try again in a minute.');
}
