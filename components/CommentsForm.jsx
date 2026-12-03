import { useState, useSyncExternalStore } from 'react';
import { submitComment } from '../services';

const subscribe = () => () => {};
const getSavedSnapshot = () => JSON.stringify({
  name: window.localStorage.getItem('name') || '',
  email: window.localStorage.getItem('email') || '',
});
const getServerSnapshot = () => JSON.stringify({ name: '', email: '' });

const CommentsForm = ({ slug }) => {
  const [error, setError] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const saved = JSON.parse(useSyncExternalStore(subscribe, getSavedSnapshot, getServerSnapshot));

  const handlePostSubmission = async (event) => {
    event.preventDefault();
    setError(false);
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const comment = form.elements.comment.value.trim();
    const storeData = form.elements.storeData.checked;
    if (!name || !email || !comment) {
      setError(true);
      return;
    }
    if (storeData) {
      window.localStorage.setItem('name', name);
      window.localStorage.setItem('email', email);
    } else {
      window.localStorage.removeItem('name');
      window.localStorage.removeItem('email');
    }
    const res = await submitComment({ name, email, comment, slug });
    if (res.createComment) {
      form.elements.comment.value = '';
      if (!storeData) {
        form.elements.name.value = '';
        form.elements.email.value = '';
      }
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    } else {
      setError(true);
    }
  };

  return (
    <form onSubmit={handlePostSubmission} className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8">
      <h3 className="text-xl mb-8 font-semibold border-b pb-4">Leave a Reply</h3>
      <div className="grid grid-cols-1 gap-4 mb-4">
        <textarea className="p-4 outline-none w-full rounded-lg h-40 focus:ring-2 focus:ring-gray-200 bg-gray-100 text-gray-700" name="comment" placeholder="Comment" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <input type="text" defaultValue={saved.name} className="py-2 px-4 outline-none w-full rounded-lg focus:ring-2 focus:ring-gray-200 bg-gray-100 text-gray-700" placeholder="Name" name="name" />
        <input type="email" defaultValue={saved.email} className="py-2 px-4 outline-none w-full rounded-lg focus:ring-2 focus:ring-gray-200 bg-gray-100 text-gray-700" placeholder="Email" name="email" />
      </div>
      <div className="grid grid-cols-1 gap-4 mb-4">
        <div>
          <input defaultChecked={Boolean(saved.name || saved.email)} type="checkbox" id="storeData" name="storeData" value="true" />
          <label className="text-gray-500 cursor-pointer" htmlFor="storeData"> Save my name, email in this browser for the next time I comment.</label>
        </div>
      </div>
      {error && <p className="text-xs text-red-500">All fields are mandatory, and comments must be configured.</p>}
      <div className="mt-8">
        <button type="submit" className="transition duration-500 ease hover:bg-indigo-900 inline-block bg-pink-600 text-lg font-medium rounded-full text-white px-8 py-3 cursor-pointer">Post Comment</button>
        {showSuccessMessage && <span className="text-xl float-right font-semibold mt-3 text-green-500">Comment submitted for review</span>}
      </div>
    </form>
  );
};

export default CommentsForm;
