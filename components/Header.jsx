import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { getCategories } from '../services';

const Header = () => {
  const [categories, setCategories] = useState([]);
  const router = useRouter();
  const activeSlug = router.pathname === '/category/[slug]' ? router.query.slug : null;
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 rounded-3xl bg-white/10 px-4 py-3 shadow-xl shadow-blue-950/20 ring-1 ring-white/25 backdrop-blur-xl sm:px-5 sm:py-4">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Graph CMS Blog home">
          <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-blue-600 text-lg font-extrabold text-white shadow-lg shadow-pink-600/40 [transform:perspective(300px)_rotateX(8deg)_rotateY(-10deg)] sm:h-11 sm:w-11">G</span>
          <span className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">Graph CMS</span>
        </Link>
        <nav aria-label="Categories" className="featured-scroll -mx-1 flex w-full gap-2 overflow-x-auto px-1 pb-1 md:mx-0 md:w-auto md:flex-1 md:justify-end md:overflow-visible md:px-0 md:pb-0">
          {categories.map((category) => {
            const isActive = category.slug === activeSlug;
            return (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                aria-current={isActive ? 'page' : undefined}
                className={`btn-chip flex-none whitespace-nowrap ring-1 ${isActive ? 'bg-white text-blue-800 ring-white' : 'bg-white/10 text-white ring-white/20 hover:bg-white hover:text-blue-800'}`}
              >
                {category.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
