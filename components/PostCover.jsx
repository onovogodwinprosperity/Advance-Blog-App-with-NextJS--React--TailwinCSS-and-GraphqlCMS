import Image from 'next/image';
import { getPostCover } from '../util';

// Shared post picture: Hygraph featuredImage first, local category cover
// otherwise. Parent must be positioned (relative/absolute) with a size.
const PostCover = ({ post, sizes, priority = false, className = '' }) => {
  const cover = getPostCover(post);
  return (
    <Image
      src={cover.src}
      alt={cover.isLocal ? `${post.title} cover artwork` : post.title}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={cover.isLocal}
      className={`cover-img object-cover ${className}`}
    />
  );
};

export default PostCover;
