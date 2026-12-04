import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../util';
import PostCover from './PostCover';

const FeaturedPostCard = ({ post }) => (
  <article className="card-3d cover-zoom relative h-64 w-[82vw] max-w-[340px] flex-none overflow-hidden rounded-[1.75rem] shadow-xl shadow-blue-950/30 sm:h-72 sm:w-auto sm:max-w-none sm:flex-1">
    <PostCover post={post} sizes="(max-width: 768px) 82vw, 33vw" />
    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/25 to-transparent" aria-hidden="true" />
    <div className="card-depth absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
      <p className="text-shadow mb-3 text-xs font-bold uppercase tracking-widest text-blue-100">{formatDate(post.createdAt)}</p>
      <h3 className="text-shadow text-xl font-extrabold leading-snug text-white sm:text-2xl">{post.title}</h3>
      <span className="mt-4 rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/35 backdrop-blur">
        Read story
      </span>
      {post.author && (
        <div className="absolute bottom-5 flex w-full items-center justify-center gap-2 px-4">
          {post.author.photo?.url && <Image alt={post.author.name} height={30} width={30} className="rounded-full drop-shadow-lg" src={post.author.photo.url} />}
          <p className="text-shadow font-medium text-white">{post.author.name}</p>
        </div>
      )}
    </div>
    <Link href={`/post/${post.slug}`} aria-label={post.title} className="absolute inset-0" />
  </article>
);

export default FeaturedPostCard;
