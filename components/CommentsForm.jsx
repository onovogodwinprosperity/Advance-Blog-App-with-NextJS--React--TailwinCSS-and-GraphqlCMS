import { useState, useSyncExternalStore } from 'react';
import { submitComment } from '../services';

const subscribe = () => () => {};
const getSavedSnapshot = () => JSON.stringify({
  name: window.localStorage.getItem('name') || '',
  email: window.localStorage.getItem('email') || '',
});
const getServerSnapshot = () => JSON.stringify({ name: '', email: '' });

const inputClass = 'w-full rounded-2xl bg-slate-100 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none ring-pink-500 transition focus:bg-white focus:ring-2';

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
    <form onSubmit={handlePostSubmission} className="panel card-3d mb-8 p-6 pb-10 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">Leave a Reply</h3>
      <div className="mb-4">
        <label htmlFor="comment" className="sr-only">Comment</label>
        <textarea id="comment" className={`${inputClass} h-40`} name="comment" placeholder="Comment" />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="name" className="sr-only">Name</label>
          <input id="name" type="text" defaultValue={saved.name} className={inputClass} placeholder="Name" name="name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">Email</label>
          <input id="email" type="email" defaultValue={saved.email} className={inputClass} placeholder="Email" name="email" autoComplete="email" />
        </div>
      </div>
      <div className="mb-4 flex items-start gap-2">
        <input defaultChecked={Boolean(saved.name || saved.email)} type="checkbox" id="storeData" name="storeData" value="true" className="mt-1 h-4 w-4 accent-pink-600" />
        <label className="cursor-pointer text-slate-500" htmlFor="storeData">Save my name and email in this browser for the next time I comment.</label>
      </div>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submitting} className="card-depth inline-block rounded-full bg-gradient-to-r from-pink-600 to-rose-500 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-pink-600/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Posting…' : 'Post Comment'}
        </button>
        {showSuccessMessage && <span role="status" className="text-lg font-semibold text-green-600">Comment posted.</span>}
      </div>
    </form>
  );
};

export default CommentsForm;
