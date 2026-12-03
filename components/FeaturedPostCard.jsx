import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../util';

const FeaturedPostCard = ({ post }) => (
  <div className="relative h-72 min-w-[260px] flex-1">
    <div className="absolute rounded-lg bg-center bg-no-repeat bg-cover shadow-md inline-block w-full h-72" style={{ backgroundImage: `url('${post.featuredImage?.url || ''}')` }} />
    <div className="absolute rounded-lg bg-center bg-gradient-to-b opacity-50 from-gray-400 via-gray-700 to-black w-full h-72" />
    <div className="flex flex-col rounded-lg p-4 items-center justify-center absolute w-full h-full">
      <p className="text-white mb-4 text-shadow font-semibold text-xs">{formatDate(post.createdAt)}</p>
      <p className="text-white mb-4 text-shadow font-semibold text-2xl text-center">{post.title}</p>
      {post.author && (
        <div className="flex items-center absolute bottom-5 w-full justify-center">
          {post.author.photo?.url && <Image alt={post.author.name} height={30} width={30} className="align-middle drop-shadow-lg rounded-full" src={post.author.photo.url} />}
          <p className="inline align-middle text-white text-shadow ml-2 font-medium">{post.author.name}</p>
        </div>
      )}
    </div>
    <Link href={`/post/${post.slug}`} aria-label={post.title} className="cursor-pointer absolute w-full h-full" />
  </div>
);

export default FeaturedPostCard;
