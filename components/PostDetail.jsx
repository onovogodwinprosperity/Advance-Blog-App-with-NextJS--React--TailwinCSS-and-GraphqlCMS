import { Fragment } from 'react';
import Image from 'next/image';
import { formatDate } from '../util';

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
        return <h3 key={index} className="text-xl font-semibold mb-4">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h3>;
      case 'paragraph':
        return <p key={index} className="mb-8">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</p>;
      case 'heading-four':
        return <h4 key={index} className="text-base font-semibold mb-4">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h4>;
      case 'heading-two':
        return <h2 key={index} className="text-2xl font-semibold mb-4">{modifiedText.map((item, i) => <Fragment key={i}>{item}</Fragment>)}</h2>;
      case 'image':
        return obj?.src ? <Image key={index} alt={obj.title || ''} height={obj.height || 400} width={obj.width || 800} src={obj.src} /> : null;
      default:
        return modifiedText;
    }
  };

  const children = post.content?.raw?.children || [];
  return (
    <div className="bg-white shadow-lg rounded-lg lg:p-8 pb-12 mb-8">
      {post.featuredImage?.url && (
        <div className="relative overflow-hidden shadow-md mb-6">
          <Image src={post.featuredImage.url} alt={post.title} width={1200} height={600} className="object-top h-full w-full object-cover shadow-lg rounded-t-lg lg:rounded-lg" />
        </div>
      )}
      <div className="px-4 lg:px-0">
        <div className="flex items-center mb-8 w-full">
          {post.author && (
            <div className="hidden md:flex items-center justify-center lg:mb-0 lg:w-auto mr-8">
              {post.author.photo?.url && <Image alt={post.author.name} height={30} width={30} className="align-middle rounded-full" src={post.author.photo.url} />}
              <p className="inline align-middle text-gray-700 ml-2 font-medium text-lg">{post.author.name}</p>
            </div>
          )}
          <div className="font-medium text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline mr-2 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <span className="align-middle">{formatDate(post.createdAt)}</span>
          </div>
        </div>
        <h1 className="mb-8 text-3xl font-semibold">{post.title}</h1>
        {children.map((typeObj, index) => {
          const childFragments = (typeObj.children || []).map((item, itemIndex) => getContentFragment(itemIndex, item.text, item));
          return getContentFragment(index, childFragments, typeObj, typeObj.type);
        })}
      </div>
    </div>
  );
};

export default PostDetail;
