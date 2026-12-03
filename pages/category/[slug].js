import { useRouter } from 'next/router';
import { getCategories, getCategoryPost } from '../../services';
import { PostCard, Categories, Loader } from '../../components';

const CategoryPost = ({ posts }) => {
  const router = useRouter();
  if (router.isFallback) return <Loader />;
  return (
    <div className="container mx-auto px-10 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="col-span-1 lg:col-span-8">
          {posts.length === 0 ? (
            <div className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8 text-center">
              <p className="text-lg text-gray-700">No posts in this category yet.</p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.node.slug} post={post.node} />)
          )}
        </div>
        <div className="col-span-1 lg:col-span-4">
          <div className="relative lg:sticky top-8">
            <Categories />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPost;

export async function getStaticProps({ params }) {
  const posts = (await getCategoryPost(params.slug)) || [];
  return { props: { posts }, revalidate: 60 };
}

export async function getStaticPaths() {
  const categories = await getCategories();
  return {
    paths: categories.map(({ slug }) => ({ params: { slug } })),
    fallback: 'blocking',
  };
}
