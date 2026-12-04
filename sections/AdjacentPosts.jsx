import { useState, useEffect } from 'react';
import { AdjacentPostCard } from '../components';
import { getAdjacentPosts } from '../services';

const AdjacentPosts = ({ createdAt, slug }) => {
  const [adjacentPost, setAdjacentPost] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  useEffect(() => {
    getAdjacentPosts(createdAt, slug)
      .then((result) => { setAdjacentPost(result); setDataLoaded(true); })
      .catch(() => { setAdjacentPost(null); setDataLoaded(true); });
  }, [createdAt, slug]);
  if (!dataLoaded || !adjacentPost) return null;
  return (
    <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-8">
      {adjacentPost.previous && (
        <div className={`${adjacentPost.next ? 'col-span-1 lg:col-span-4' : 'col-span-1 lg:col-span-8'} adjacent-post card-3d cover-zoom relative h-64 overflow-hidden sm:h-72 rounded-[1.75rem] shadow-xl shadow-blue-950/30`}>
          <AdjacentPostCard post={adjacentPost.previous} position="LEFT" />
        </div>
      )}
      {adjacentPost.next && (
        <div className={`${adjacentPost.previous ? 'col-span-1 lg:col-span-4' : 'col-span-1 lg:col-span-8'} adjacent-post card-3d cover-zoom relative h-64 overflow-hidden sm:h-72 rounded-[1.75rem] shadow-xl shadow-blue-950/30`}>
          <AdjacentPostCard post={adjacentPost.next} position="RIGHT" />
        </div>
      )}
    </div>
  );
};

export default AdjacentPosts;
