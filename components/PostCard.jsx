import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../util';
import PostCover from './PostCover';

const PostCard = ({ post }) => (
  <article className="panel card-3d mb-8 overflow-hidden">
    <Link href={`/post/${post.slug}`} className="cover-zoom relative block aspect-[16/9] overflow-hidden" aria-label={post.title}>
      <PostCover post={post} sizes="(max-width: 1024px) 100vw, 66vw" />
      <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blue-950/55 to-transparent" aria-hidden="true" />
      <span className="absolute bottom-4 left-5 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/40 backdrop-blur">
        {post.categories?.[0]?.name || 'Article'}
      </span>
    </Link>
    <div className="p-5 sm:p-8">
      {(post.categories || []).length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {post.categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="btn-chip bg-blue-50 text-blue-700 ring-1 ring-blue-100 hover:bg-blue-600 hover:text-white">
              {category.name}
            </Link>
          ))}
        </div>
      )}
      <h2 className="mb-4 text-[1.65rem] font-extrabold leading-tight text-slate-900 transition hover:text-pink-600 sm:text-3xl">
        <Link href={`/post/${post.slug}`}>{post.title}</Link>
      </h2>
      <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
        {post.author && (
          <span className="flex items-center gap-2">
            {post.author.photo?.url
              ? <Image alt={post.author.name} height={30} width={30} className="rounded-full" src={post.author.photo.url} />
              : <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-pink-500 text-xs font-bold text-white">{post.author.name?.charAt(0) || 'A'}</span>}
            {post.author.name}
          </span>
        )}
        <span>{formatDate(post.createdAt)}</span>
      </div>
      <p className="mb-6 leading-relaxed text-slate-600">{post.excerpt}</p>
      <Link href={`/post/${post.slug}`} className="btn-primary w-full sm:w-auto">
        Continue Reading
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  </article>
);

export default PostCard;
