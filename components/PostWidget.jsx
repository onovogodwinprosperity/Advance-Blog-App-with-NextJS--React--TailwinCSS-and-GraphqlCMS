import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDate, postGradient } from '../util';
import { getSimilarPosts, getRecentPosts } from '../services';

const PostWidget = ({ categories, slug }) => {
  const [relatedPosts, setRelatedPosts] = useState([]);
  useEffect(() => {
    const load = slug ? getSimilarPosts(categories, slug) : getRecentPosts();
    load.then(setRelatedPosts).catch(() => setRelatedPosts([]));
  }, [slug, categories]);
  return (
    <div className="panel card-3d mb-8 p-6 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">{slug ? 'Related Posts' : 'Recent Posts'}</h3>
      {relatedPosts.length === 0 ? (
        <p className="text-slate-500">No posts yet.</p>
      ) : relatedPosts.map((post) => (
        <div key={post.slug} className="mb-5 flex w-full items-center gap-4">
          <div className="w-16 flex-none">
            {post.featuredImage?.url
              ? <Image alt={post.title} height={60} width={60} className="h-14 w-14 rounded-2xl object-cover" src={post.featuredImage.url} />
              : <div aria-hidden="true" className="post-media h-14 w-14 rounded-2xl" style={{ backgroundImage: postGradient(post.slug) }} />}
          </div>
          <div className="min-w-0 flex-grow">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{formatDate(post.createdAt)}</p>
            <Link href={`/post/${post.slug}`} className="font-semibold leading-snug text-slate-800 transition hover:text-pink-600">{post.title}</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostWidget;
