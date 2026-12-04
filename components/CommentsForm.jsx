import { useState, useSyncExternalStore } from 'react';
import { submitComment } from '../services';

const subscribe = () => () => {};
const getSavedSnapshot = () => JSON.stringify({
  name: window.localStorage.getItem('name') || '',
  email: window.localStorage.getItem('email') || '',
});
const getServerSnapshot = () => JSON.stringify({ name: '', email: '' });

const inputClass = 'min-h-12 w-full rounded-2xl bg-slate-100 px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 outline-none ring-pink-500 transition focus:bg-white focus:ring-2';
const labelClass = 'mb-2 block text-sm font-bold text-slate-700';

const CommentsForm = ({ slug }) => {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const saved = JSON.parse(useSyncExternalStore(subscribe, getSavedSnapshot, getServerSnapshot));

  const handlePostSubmission = async (event) => {
    event.preventDefault();
    setError('');
    setShowSuccessMessage(false);
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const comment = form.elements.comment.value.trim();
    const storeData = form.elements.storeData.checked;
    if (!name || !email || !comment) {
      setError('All fields are mandatory.');
      return;
    }
    if (storeData) {
      window.localStorage.setItem('name', name);
      window.localStorage.setItem('email', email);
    } else {
      window.localStorage.removeItem('name');
      window.localStorage.removeItem('email');
    }
    setSubmitting(true);
    const res = await submitComment({ name, email, comment, slug });
    setSubmitting(false);
    if (res.createComment) {
      form.elements.comment.value = '';
      if (!storeData) {
        form.elements.name.value = '';
        form.elements.email.value = '';
      }
      setShowSuccessMessage(true);
      window.dispatchEvent(new CustomEvent('comment-posted', { detail: { slug } }));
      setTimeout(() => setShowSuccessMessage(false), 5000);
    } else {
      setError(res.error || 'Could not submit comment. Please try again.');
    }
  };

  return (
    <form onSubmit={handlePostSubmission} className="panel card-3d mb-8 p-5 pb-8 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">Leave a Reply</h3>
      <div className="mb-4">
        <label htmlFor="comment" className={labelClass}>Comment</label>
        <textarea id="comment" className={`${inputClass} h-40`} name="comment" placeholder="Share your thoughts…" />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input id="name" type="text" defaultValue={saved.name} className={inputClass} placeholder="Your name" name="name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" type="email" defaultValue={saved.email} className={inputClass} placeholder="you@example.com" name="email" autoComplete="email" />
        </div>
      </div>
      <div className="mb-4 flex items-start gap-2">
        <input defaultChecked={Boolean(saved.name || saved.email)} type="checkbox" id="storeData" name="storeData" value="true" className="mt-0.5 h-5 w-5 flex-none accent-pink-600" />
        <label className="cursor-pointer py-0.5 text-slate-500" htmlFor="storeData">Save my name and email in this browser for the next time I comment.</label>
      </div>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submitting} className="btn-primary w-full text-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto">
          {submitting ? 'Posting…' : 'Post Comment'}
        </button>
        {showSuccessMessage && <span role="status" className="rounded-full bg-green-50 px-4 py-2 font-semibold text-green-700 ring-1 ring-green-200">Comment posted.</span>}
      </div>
    </form>
  );
};

export default CommentsForm;
