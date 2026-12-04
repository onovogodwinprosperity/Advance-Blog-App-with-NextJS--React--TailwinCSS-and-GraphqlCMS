import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatDate } from '../util';
import { getSimilarPosts, getRecentPosts } from '../services';
import PostCover from './PostCover';

const PostWidget = ({ categories, slug }) => {
  const [relatedPosts, setRelatedPosts] = useState([]);
  useEffect(() => {
    const load = slug ? getSimilarPosts(categories, slug) : getRecentPosts();
    load.then(setRelatedPosts).catch(() => setRelatedPosts([]));
  }, [slug, categories]);
  return (
    <div className="panel card-3d mb-8 p-5 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">{slug ? 'Related Posts' : 'Recent Posts'}</h3>
      {relatedPosts.length === 0 ? (
        <p className="text-slate-500">No posts yet.</p>
      ) : relatedPosts.map((post) => (
        <Link key={post.slug} href={`/post/${post.slug}`} className="cover-zoom group mb-3 flex min-h-[64px] w-full items-center gap-4 rounded-2xl p-2 transition hover:bg-blue-50">
          <span className="relative block h-14 w-20 flex-none overflow-hidden rounded-xl shadow">
            <PostCover post={post} sizes="80px" />
          </span>
          <span className="min-w-0 flex-grow">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">{formatDate(post.createdAt)}</span>
            <span className="block font-semibold leading-snug text-slate-800 transition group-hover:text-pink-600">{post.title}</span>
          </span>
        </Link>
      ))}
    </div>
  );
};

export default PostWidget;
