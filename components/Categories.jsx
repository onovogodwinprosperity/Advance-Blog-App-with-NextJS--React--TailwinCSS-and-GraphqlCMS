import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCategories } from '../services';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);
  return (
    <div className="bg-white shadow-lg rounded-lg p-8 pb-12 mb-8">
      <h3 className="text-xl mb-8 font-semibold border-b pb-4">Categories</h3>
      {categories.length === 0 ? (
        <p className="text-gray-500 pb-3">No categories yet.</p>
      ) : categories.map((category, index) => (
        <Link key={category.slug} href={`/category/${category.slug}`} className={`cursor-pointer block ${index === categories.length - 1 ? 'border-b-0' : 'border-b'} pb-3 mb-3`}>{category.name}</Link>
      ))}
    </div>
  );
};

export default Categories;
