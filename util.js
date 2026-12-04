export function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(date);
}

// Deterministic gradient for posts without a featured image, so every
// card still has a designed, colourful header.
export function postGradient(slug = '') {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 360;
  }
  const hue = 210 + (hash % 90); // stay in the blue-to-pink brand range
  return `linear-gradient(135deg, hsl(${hue} 85% 45%) 0%, hsl(${(hue + 45) % 360} 80% 38%) 55%, hsl(${(hue + 95) % 360} 75% 42%) 100%)`;
}
