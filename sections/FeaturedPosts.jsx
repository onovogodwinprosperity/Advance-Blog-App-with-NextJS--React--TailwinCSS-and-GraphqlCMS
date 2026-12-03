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
    <div className="mb-8 flex gap-4 overflow-x-auto featured-scroll pb-2">
      {featuredPosts.map((post) => <FeaturedPostCard key={post.slug} post={post} />)}
    </div>
  );
};

export default FeaturedPosts;
