import Link from 'next/link';
import { useRouter } from 'next/router';
import { getCategories, getCategoryPost } from '../../services';
import { PostCard, Categories, Loader } from '../../components';

const titleCase = (slug = '') => slug.split('-').map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word)).join(' ');

const CategoryPost = ({ posts, categoryName }) => {
  const router = useRouter();
  if (router.isFallback) return <Loader />;
  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 sm:px-6">
      <section className="card-3d mb-10 mt-4 rounded-[2rem] bg-white/10 px-5 py-9 shadow-xl shadow-blue-950/25 ring-1 ring-white/25 backdrop-blur-xl sm:mt-6 sm:px-10">
        <p className="card-depth mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-300">Category</p>
        <h1 className="card-depth text-[2rem] font-extrabold leading-tight text-white sm:text-4xl">{categoryName}</h1>
        <p className="mt-3 text-blue-100">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p>
        <Link href="/" className="btn-ghost mt-6">← All articles</Link>
      </section>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-1 lg:col-span-8">
          {posts.length === 0 ? (
            <div className="panel mb-8 p-8 text-center">
              <p className="text-lg text-slate-600">No posts in this category yet.</p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.node.slug} post={post.node} />)
          )}
        </div>
        <aside className="col-span-1 lg:col-span-4">
          <div className="relative top-32 lg:sticky">
            <Categories />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CategoryPost;

export async function getStaticProps({ params }) {
  const posts = (await getCategoryPost(params.slug)) || [];
  const categoryName = posts[0]?.node?.categories?.find((c) => c.slug === params.slug)?.name || titleCase(params.slug);
  return { props: { posts, categoryName }, revalidate: 60 };
}

export async function getStaticPaths() {
  const categories = await getCategories();
  return {
    paths: categories.map(({ slug }) => ({ params: { slug } })),
    fallback: 'blocking',
  };
}
