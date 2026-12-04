import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCategories } from '../services';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);
  return (
    <div className="panel card-3d mb-8 p-6 sm:p-8">
      <h3 className="mb-6 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">Categories</h3>
      {categories.length === 0 ? (
        <p className="text-slate-500">No categories yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 ring-1 ring-blue-100 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white">
              {category.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
