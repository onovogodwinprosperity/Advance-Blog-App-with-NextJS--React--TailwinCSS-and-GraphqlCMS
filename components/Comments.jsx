import { useEffect, useState } from 'react';
import { formatDate } from '../util';
import { getComments } from '../services';

const Comments = ({ slug }) => {
  const [comments, setComments] = useState([]);
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      getComments(slug)
        .then((result) => { if (!cancelled) setComments(result || []); })
        .catch(() => { if (!cancelled) setComments([]); });
    };
    load();
    const onPosted = (event) => {
      if (event.detail?.slug === slug) {
        // Give the publish a moment to become readable, then refresh.
        setTimeout(load, 800);
      }
    };
    window.addEventListener('comment-posted', onPosted);
    return () => {
      cancelled = true;
      window.removeEventListener('comment-posted', onPosted);
    };
  }, [slug]);
  if (comments.length === 0) return null;
  return (
    <div className="panel card-3d mb-8 p-5 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">{comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}</h3>
      {comments.map((comment, index) => (
        <div key={`${comment.name}-${comment.createdAt}-${index}`} className="mb-4 flex gap-4 rounded-2xl bg-slate-50 p-4 last:mb-0">
          <span aria-hidden="true" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-gradient-to-br from-blue-600 to-pink-500 font-bold text-white">
            {comment.name?.charAt(0)?.toUpperCase() || '?'}
          </span>
          <div className="min-w-0">
            <p className="mb-1 text-sm text-slate-500"><span className="font-bold text-slate-900">{comment.name}</span> · {formatDate(comment.createdAt)}</p>
            <p className="whitespace-pre-line leading-relaxed text-slate-600">{comment.comment}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Comments;
