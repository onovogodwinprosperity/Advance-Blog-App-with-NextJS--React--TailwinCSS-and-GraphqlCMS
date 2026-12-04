import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCategories } from '../services';

const Header = () => {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl bg-white/10 px-5 py-4 shadow-xl shadow-blue-950/20 ring-1 ring-white/25 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3" aria-label="Graph CMS Blog home">
          <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-blue-600 text-lg font-extrabold text-white shadow-lg shadow-pink-600/40 [transform:perspective(300px)_rotateX(8deg)_rotateY(-10deg)]">G</span>
          <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Graph CMS</span>
        </Link>
        <nav aria-label="Categories" className="flex w-full gap-2 overflow-x-auto pb-1 md:w-auto md:flex-1 md:justify-end md:overflow-visible md:pb-0">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white hover:text-blue-800"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
