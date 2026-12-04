const readEndpoint = process.env.GRAPHCMS_ENDPOINT || process.env.NEXT_PUBLIC_GRAPHCMS_ENDPOINT;
const token = process.env.GRAPHCMS_TOKEN;

function deriveMutationEndpoint(endpoint) {
  if (!endpoint) return null;
  try {
    const url = new URL(endpoint);
    // Hygraph serves public reads from a CDN host; mutations must go to the
    // non-CDN Content API host (e.g. eu-west-2.hygraph.com, not
    // eu-west-2.cdn.hygraph.com).
    url.hostname = url.hostname.replace('.cdn.', '.');
    return url.toString();
  } catch {
    return endpoint;
  }
}

const mutationEndpoint = process.env.GRAPHCMS_MUTATION_ENDPOINT || deriveMutationEndpoint(readEndpoint);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function hygraphRequest(query, variables) {
  const response = await fetch(mutationEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(8000),
  });
  const json = await response.json().catch(() => null);
  if (!response.ok || !json || json.errors) {
    return null;
  }
  return json.data || null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const comment = typeof body.comment === 'string' ? body.comment.trim() : '';
  const slug = typeof body.slug === 'string' ? body.slug.trim() : '';

  if (!name || !email || !comment || !slug) {
    return res.status(400).json({ error: 'All fields are mandatory' });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (comment.length > 2000) {
    return res.status(400).json({ error: 'Comment is too long (2000 characters maximum)' });
  }
  if (!mutationEndpoint || !token) {
    return res.status(503).json({ error: 'Comments are not configured' });
  }

  try {
    const created = await hygraphRequest(
      `mutation CreateComment($name: String!, $email: String!, $comment: String!, $slug: String!) { createComment(data: { name: $name, email: $email, comment: $comment, post: { connect: { slug: $slug } } }) { id } }`,
      { name, email, comment, slug },
    );
    const commentId = created?.createComment?.id;
    if (!commentId) {
      return res.status(502).json({ error: 'Could not submit comment. Please try again.' });
    }

    // Public reads only return the Published stage, so publish the new
    // comment for it to appear on the post.
    const published = await hygraphRequest(
      `mutation PublishComment($id: ID!) { publishComment(where: { id: $id }) { id } }`,
      { id: commentId },
    );
    if (!published?.publishComment?.id) {
      return res.status(502).json({ error: 'Your comment was saved but could not be published. Please try again later.' });
    }

    return res.status(200).json({
      createComment: { id: commentId },
      publishComment: { id: published.publishComment.id },
    });
  } catch {
    return res.status(502).json({ error: 'Could not submit comment. Please try again.' });
  }
}
