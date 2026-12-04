import Link from 'next/link';
import { FeaturedPosts } from '../sections/index';
import { PostCard, Categories, PostWidget } from '../components';
import { getPosts } from '../services';

export default function Home({ posts }) {
  const categories = [...new Map(
    posts.flatMap(({ node }) => (node.categories || []).map((c) => [c.slug, c])),
  ).values()];
  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 sm:px-6">
      <section className="card-3d mb-10 mt-4 overflow-hidden rounded-[2rem] bg-white/10 px-5 py-9 shadow-xl shadow-blue-950/25 ring-1 ring-white/25 backdrop-blur-xl sm:mt-6 sm:px-10 sm:py-14">
        <p className="card-depth mb-4 text-xs font-bold uppercase tracking-[0.25em] text-pink-300">Technology · AI · Business</p>
        <h1 className="card-depth max-w-3xl text-[2rem] font-extrabold leading-tight text-white sm:text-5xl">
          Ideas for building faster, smarter products.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
          Practical articles on web development, artificial intelligence, and digital business — written from real projects.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#latest" className="btn-primary">Read latest articles</a>
          <a href="#categories" className="btn-ghost">Browse categories</a>
        </div>
        {categories.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`} className="btn-chip bg-white/15 text-white ring-1 ring-white/25 hover:bg-white hover:text-blue-800">
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </section>
      <FeaturedPosts />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-1 lg:col-span-8">
          <h2 id="latest" className="mb-6 scroll-mt-32 text-2xl font-extrabold text-white">Latest articles</h2>
          {posts.length === 0 ? (
            <div className="panel mb-8 p-8 text-center">
              <h2 className="mb-4 text-3xl font-extrabold text-slate-900">Graph CMS Blog</h2>
              <p className="text-lg text-slate-600">
                No posts are available yet. Once the CMS endpoint is configured, published posts will appear here automatically.
              </p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.node.slug} post={post.node} />)
          )}
        </div>
        <aside id="categories" className="col-span-1 scroll-mt-32 lg:col-span-4">
          <div className="relative top-32 lg:sticky">
            <PostWidget />
            <Categories />
          </div>
        </aside>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const posts = (await getPosts()) || [];
  return { props: { posts }, revalidate: 60 };
}
