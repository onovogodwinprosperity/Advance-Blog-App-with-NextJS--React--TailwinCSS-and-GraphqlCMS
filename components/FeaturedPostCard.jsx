import Image from 'next/image';
import Link from 'next/link';
import { formatDate, postGradient } from '../util';

const FeaturedPostCard = ({ post }) => (
  <article className="card-3d relative h-72 min-w-[270px] flex-1 overflow-hidden rounded-[1.75rem] shadow-xl shadow-blue-950/30">
    {post.featuredImage?.url ? (
      <Image src={post.featuredImage.url} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 80vw, 33vw" />
    ) : (
      <div className="post-media absolute inset-0" style={{ backgroundImage: postGradient(post.slug) }} aria-hidden="true" />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/25 to-transparent" aria-hidden="true" />
    <div className="card-depth absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
      <p className="text-shadow mb-3 text-xs font-bold uppercase tracking-widest text-blue-100">{formatDate(post.createdAt)}</p>
      <h3 className="text-shadow text-2xl font-extrabold leading-snug text-white">{post.title}</h3>
      {post.author && (
        <div className="absolute bottom-5 flex w-full items-center justify-center gap-2">
          {post.author.photo?.url && <Image alt={post.author.name} height={30} width={30} className="rounded-full drop-shadow-lg" src={post.author.photo.url} />}
          <p className="text-shadow font-medium text-white">{post.author.name}</p>
        </div>
      )}
    </div>
    <Link href={`/post/${post.slug}`} aria-label={post.title} className="absolute inset-0" />
  </article>
);

export default FeaturedPostCard;
