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

// Local cover artwork used when a Hygraph post has no featured image yet.
// Keys are category slugs; names are matched as a fallback so new posts in
// these categories get a designed cover automatically.
const CATEGORY_COVERS = {
  'web-development': '/covers/web-development.svg',
  technology: '/covers/technology.svg',
  ai: '/covers/ai.svg',
  business: '/covers/business.svg',
};

const COVER_KEYWORDS = [
  ['web', '/covers/web-development.svg'],
  ['develop', '/covers/web-development.svg'],
  ['tech', '/covers/technology.svg'],
  ['ai', '/covers/ai.svg'],
  ['machine', '/covers/ai.svg'],
  ['business', '/covers/business.svg'],
  ['startup', '/covers/business.svg'],
];

export function categoryCover(post) {
  const categories = post?.categories || [];
  for (const category of categories) {
    if (category?.slug && CATEGORY_COVERS[category.slug]) {
      return CATEGORY_COVERS[category.slug];
    }
  }
  for (const category of categories) {
    const name = (category?.name || '').toLowerCase();
    const match = COVER_KEYWORDS.find(([keyword]) => name.includes(keyword));
    if (match) return match[1];
  }
  return '/covers/default.svg';
}

// Picture choice for every post surface: the Hygraph featured image always
// wins; otherwise the designed local category cover is used so no post is
// ever blank. Set a Featured Image on the Hygraph post to replace the cover.
export function getPostCover(post) {
  if (post?.featuredImage?.url) {
    return { src: post.featuredImage.url, isLocal: false };
  }
  return { src: categoryCover(post), isLocal: true };
}
