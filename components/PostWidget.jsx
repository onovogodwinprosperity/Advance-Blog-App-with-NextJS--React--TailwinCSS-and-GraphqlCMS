import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../util';
import { getSimilarPosts, getRecentPosts } from '../services';

const PostWidget = ({ categories, slug }) => {
  const [relatedPosts, setRelatedPosts] = useState([]);
  useEffect(() => {
    const load = slug ? getSimilarPosts(categories, slug) : getRecentPosts();
    load.then(setRelatedPosts).catch(() => setRelatedPosts([]));
  }, [slug, categories]);
  return (
    <div className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8">
      <h3 className="text-xl mb-8 font-semibold border-b pb-4">{slug ? 'Related Posts' : 'Recent Posts'}</h3>
      {relatedPosts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
      ) : relatedPosts.map((post) => (
        <div key={post.slug} className="flex items-center w-full mb-4">
          <div className="w-16 flex-none">
            {post.featuredImage?.url && <Image alt={post.title} height={60} width={60} className="align-middle rounded-full" src={post.featuredImage.url} />}
          </div>
          <div className="flex-grow ml-4">
            <p className="text-gray-500 text-xs">{formatDate(post.createdAt)}</p>
            <Link href={`/post/${post.slug}`} className="text-base">{post.title}</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostWidget;
