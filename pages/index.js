import { FeaturedPosts } from '../sections/index';
import { PostCard, Categories, PostWidget } from '../components';
import { getPosts } from '../services';

export default function Home({ posts }) {
  return (
    <div className="container mx-auto px-10 mb-8">
      <FeaturedPosts />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 col-span-1">
          {posts.length === 0 ? (
            <div className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8 text-center">
              <h1 className="text-3xl font-semibold mb-4">Graph CMS Blog</h1>
              <p className="text-lg text-gray-700">
                No posts are available yet. Once the CMS endpoint is configured, published posts will appear here automatically.
              </p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.node.slug} post={post.node} />)
          )}
        </div>
        <div className="lg:col-span-4 col-span-1">
          <div className="lg:sticky relative top-8">
            <PostWidget />
            <Categories />
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const posts = (await getPosts()) || [];
  return { props: { posts }, revalidate: 60 };
}
