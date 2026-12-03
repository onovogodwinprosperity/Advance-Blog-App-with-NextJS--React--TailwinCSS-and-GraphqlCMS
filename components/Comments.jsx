import { useEffect, useState } from 'react';
import { formatDate } from '../util';
import { getComments } from '../services';

const Comments = ({ slug }) => {
  const [comments, setComments] = useState([]);
  useEffect(() => {
    getComments(slug).then(setComments).catch(() => setComments([]));
  }, [slug]);
  if (comments.length === 0) return null;
  return (
    <div className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8">
      <h3 className="text-xl mb-8 font-semibold border-b pb-4">{comments.length} Comments</h3>
      {comments.map((comment, index) => (
        <div key={`${comment.name}-${comment.createdAt}-${index}`} className="border-b border-gray-100 mb-4 pb-4">
          <p className="mb-4"><span className="font-semibold">{comment.name}</span> on {formatDate(comment.createdAt)}</p>
          <p className="whitespace-pre-line text-gray-600 w-full">{comment.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default Comments;
