import Image from 'next/image';
import Link from 'next/link';
import { formatDate, postGradient } from '../util';

const PostCard = ({ post }) => (
  <article className="panel card-3d mb-8 overflow-hidden">
    <Link href={`/post/${post.slug}`} className="block" aria-label={post.title}>
      {post.featuredImage?.url ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={post.featuredImage.url} alt={post.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" />
        </div>
      ) : (
        <div className="post-media flex aspect-[16/9] items-end p-6" style={{ backgroundImage: postGradient(post.slug) }}>
          <span className="card-depth relative z-10 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/40 backdrop-blur">
            {post.categories?.[0]?.name || 'Article'}
          </span>
        </div>
      )}
    </Link>
    <div className="p-6 sm:p-8">
      {(post.categories || []).length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {post.categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-100 transition hover:bg-blue-600 hover:text-white">
              {category.name}
            </Link>
          ))}
        </div>
      )}
      <h2 className="mb-4 text-2xl font-extrabold leading-tight text-slate-900 transition hover:text-pink-600 sm:text-3xl">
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
      <Link href={`/post/${post.slug}`} className="card-depth inline-block rounded-full bg-gradient-to-r from-pink-600 to-rose-500 px-7 py-3 font-semibold text-white shadow-lg shadow-pink-600/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl">
        Continue Reading
      </Link>
    </div>
  </article>
);

export default PostCard;
