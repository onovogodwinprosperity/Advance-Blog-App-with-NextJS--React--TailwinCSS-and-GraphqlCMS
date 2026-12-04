const graphqlAPI = process.env.GRAPHCMS_ENDPOINT || process.env.NEXT_PUBLIC_GRAPHCMS_ENDPOINT;

async function graphQLRequest(query, variables) {
  if (!graphqlAPI) return null;
  try {
    const response = await fetch(graphqlAPI, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const json = await response.json();
    if (json.errors) return null;
    return json.data || null;
  } catch {
    return null;
  }
}

const postFields = `
  author { bio name id photo { url } }
  createdAt
  slug
  title
  excerpt
  featuredImage { url }
  categories { name slug }
`;

export const getPosts = async () => {
  const data = await graphQLRequest(`query MyQuery { postsConnection { edges { cursor node { ${postFields} } } } }`);
  return data?.postsConnection?.edges || [];
};

export const getCategories = async () => {
  const data = await graphQLRequest(`query GetCategories { categories { name slug } }`);
  return data?.categories || [];
};

export const getPostDetails = async (slug) => {
  const data = await graphQLRequest(
    `query GetPostDetails($slug: String!) { post(where: { slug: $slug }) { title excerpt featuredImage { url } author { name bio photo { url } } createdAt slug content { raw } categories { name slug } } }`,
    { slug },
  );
  return data?.post || null;
};

export const getSimilarPosts = async (categories, slug) => {
  const data = await graphQLRequest(
    `query GetSimilarPosts($slug: String!, $categories: [String!]) { posts(where: { slug_not: $slug, AND: { categories_some: { slug_in: $categories } } }, last: 3) { title featuredImage { url } createdAt slug categories { name slug } } }`,
    { slug, categories: categories || [] },
  );
  return data?.posts || [];
};

export const getAdjacentPosts = async (createdAt, slug) => {
  const data = await graphQLRequest(
    `query GetAdjacentPosts($createdAt: DateTime!, $slug: String!) { next: posts(first: 1, orderBy: createdAt_ASC, where: { slug_not: $slug, AND: { createdAt_gte: $createdAt } }) { title featuredImage { url } createdAt slug categories { name slug } } previous: posts(first: 1, orderBy: createdAt_DESC, where: { slug_not: $slug, AND: { createdAt_lte: $createdAt } }) { title featuredImage { url } createdAt slug categories { name slug } } }`,
    { slug, createdAt },
  );
  return { next: data?.next?.[0] || null, previous: data?.previous?.[0] || null };
};

export const getCategoryPost = async (slug) => {
  const data = await graphQLRequest(
    `query GetCategoryPost($slug: String!) { postsConnection(where: { categories_some: { slug: $slug } }) { edges { cursor node { ${postFields} } } } }`,
    { slug },
  );
  return data?.postsConnection?.edges || [];
};

export const getFeaturedPosts = async () => {
  const data = await graphQLRequest(`query GetFeaturedPosts { posts(where: { featuredPost: true }) { author { name photo { url } } featuredImage { url } title slug createdAt categories { name slug } } }`);
  return data?.posts || [];
};

export const submitComment = async (obj) => {
  try {
    const result = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(obj),
    });
    const data = await result.json().catch(() => ({}));
    if (!result.ok) {
      return { error: data.error || 'Could not submit comment. Please try again.' };
    }
    return data;
  } catch {
    return { error: 'Network error. Please check your connection and try again.' };
  }
};

export const getComments = async (slug) => {
  const data = await graphQLRequest(
    `query GetComments($slug: String!) { comments(where: { post: { slug: $slug } }) { name createdAt comment } }`,
    { slug },
  );
  return data?.comments || [];
};

export const getRecentPosts = async () => {
  const data = await graphQLRequest(`query GetRecentPosts { posts(orderBy: createdAt_ASC, last: 3) { title featuredImage { url } createdAt slug categories { name slug } } }`);
  return data?.posts || [];
};
