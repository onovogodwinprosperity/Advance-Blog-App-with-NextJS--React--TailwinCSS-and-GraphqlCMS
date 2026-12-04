import Image from 'next/image';
import Link from 'next/link';
import { formatDate, postGradient } from '../util';

const AdjacentPostCard = ({ post, position }) => (
  <>
    {post.featuredImage?.url
      ? <Image src={post.featuredImage.url} alt={post.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
      : <div className="post-media absolute inset-0" style={{ backgroundImage: postGradient(post.slug) }} aria-hidden="true" />}
    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/30 to-transparent" aria-hidden="true" />
    <div className="card-depth absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
      <p className="text-shadow mb-2 text-xs font-bold uppercase tracking-widest text-blue-100">{formatDate(post.createdAt)}</p>
      <p className="text-shadow text-2xl font-extrabold leading-snug text-white">{post.title}</p>
    </div>
    <Link href={`/post/${post.slug}`} aria-label={post.title} className="absolute inset-0 z-10" />
    {position === 'LEFT' && (
      <div className="arrow-btn absolute bottom-5 left-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 py-3 text-center shadow-lg" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 w-full text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
      </div>
    )}
    {position === 'RIGHT' && (
      <div className="arrow-btn absolute bottom-5 right-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 py-3 text-center shadow-lg" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 w-full text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
      </div>
    )}
  </>
);

export default AdjacentPostCard;
