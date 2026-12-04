import { useState, useEffect } from 'react';
import { FeaturedPostCard } from '../components';
import { getFeaturedPosts } from '../services';

const FeaturedPosts = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  useEffect(() => {
    getFeaturedPosts()
      .then((result) => { setFeaturedPosts(result || []); setDataLoaded(true); })
      .catch(() => { setFeaturedPosts([]); setDataLoaded(true); });
  }, []);
  if (dataLoaded && featuredPosts.length === 0) return null;
  return (
    <section className="mb-10" aria-label="Featured posts">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-extrabold text-white">Featured</h2>
        <span className="text-sm font-semibold text-blue-100 sm:hidden">Swipe →</span>
      </div>
      <div className="featured-scroll flex gap-4 overflow-x-auto pb-3 sm:gap-5">
        {featuredPosts.map((post) => <FeaturedPostCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
};

export default FeaturedPosts;
