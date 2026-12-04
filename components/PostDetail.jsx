import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../util';
import PostCover from './PostCover';

const PostDetail = ({ post }) => {
  const getContentFragment = (index, text, obj, type) => {
    let modifiedText = text;
    if (obj) {
      if (obj.bold) modifiedText = <b key={index}>{text}</b>;
      if (obj.italic) modifiedText = <em key={index}>{text}</em>;
      if (obj.underline) modifiedText = <u key={index}>{text}</u>;
    }
    switch (type) {
      case 'heading-three':
        return <h3 key={index} className="mb-4 mt-8 text-xl font-bold text-slate-900">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h3>;
      case 'paragraph':
        return <p key={index} className="mb-6">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</p>;
      case 'heading-four':
        return <h4 key={index} className="mb-4 mt-6 text-base font-bold text-slate-900">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h4>;
      case 'heading-two':
        return <h2 key={index} className="mb-4 mt-10 text-2xl font-extrabold text-slate-900">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h2>;
      case 'image':
        return obj?.src ? <Image key={index} alt={obj.title || ''} height={obj.height || 400} width={obj.width || 800} src={obj.src} className="my-6 h-auto w-full rounded-2xl shadow-lg" /> : null;
      default:
        return modifiedText;
    }
  };

  const children = post.content?.raw?.children || [];
  return (
    <article className="panel card-3d mb-8 overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden">
        <PostCover post={post} sizes="(max-width: 1024px) 100vw, 66vw" priority />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blue-950/55 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-4 left-5 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white ring-1 ring-white/40 backdrop-blur sm:left-8">
          {post.categories?.[0]?.name || 'Article'}
        </span>
      </div>
      <div className="p-5 sm:p-10">
        {(post.categories || []).length > 0 && (
          <div className="mb-5 flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`} className="btn-chip bg-blue-50 text-blue-700 ring-1 ring-blue-100 hover:bg-blue-600 hover:text-white">
                {category.name}
              </Link>
            ))}
          </div>
        )}
        <h1 className="mb-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{post.title}</h1>
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-100 pb-6 text-sm font-medium text-slate-500">
          {post.author && (
            <span className="flex items-center gap-2">
              {post.author.photo?.url
                ? <Image alt={post.author.name} height={34} width={34} className="rounded-full" src={post.author.photo.url} />
                : <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-pink-500 text-sm font-bold text-white">{post.author.name?.charAt(0) || 'A'}</span>}
              {post.author.name}
            </span>
          )}
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <div className="article-body text-lg">
          {children.map((typeObj, index) => {
            const childFragments = (typeObj.children || []).map((item, itemIndex) => getContentFragment(itemIndex, item.text, item));
            return getContentFragment(index, childFragments, typeObj, typeObj.type);
          })}
        </div>
      </div>
    </article>
  );
};

export default PostDetail;
