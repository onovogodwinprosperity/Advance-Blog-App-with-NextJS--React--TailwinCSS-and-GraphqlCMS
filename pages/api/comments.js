const graphqlAPI = process.env.GRAPHCMS_ENDPOINT || process.env.NEXT_PUBLIC_GRAPHCMS_ENDPOINT;
const token = process.env.GRAPHCMS_TOKEN;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { name, email, comment, slug } = req.body || {};
  if (!name || !email || !comment || !slug) {
    return res.status(400).json({ error: 'All fields are mandatory' });
  }
  if (!graphqlAPI || !token) {
    return res.status(503).json({ error: 'Comments are not configured' });
  }
  const query = `mutation CreateComment($name: String!, $email: String!, $comment: String!, $slug: String!) { createComment(data: { name: $name, email: $email, comment: $comment, post: { connect: { slug: $slug } } }) { id } }`;
  try {
    const response = await fetch(graphqlAPI, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query, variables: { name, email, comment, slug } }),
      signal: AbortSignal.timeout(5000),
    });
    const json = await response.json().catch(() => null);
    if (!response.ok || !json || json.errors) {
      return res.status(502).json({ error: 'Could not submit comment' });
    }
    return res.status(200).json(json.data);
  } catch {
    return res.status(502).json({ error: 'Could not submit comment' });
  }
}
