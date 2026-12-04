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
      <h2 className="mb-5 text-2xl font-extrabold text-white">Featured</h2>
      <div className="featured-scroll flex gap-5 overflow-x-auto pb-3">
        {featuredPosts.map((post) => <FeaturedPostCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
};

export default FeaturedPosts;
