import Link from 'next/link';
import Header from './Header';

const Layout = ({ children }) => (
  <>
    <div className="bg-orbs" aria-hidden="true"><span /><span /><span /></div>
    <Header />
    <main>{children}</main>
    <footer className="mx-auto max-w-7xl px-3 pb-10 pt-2 sm:px-6">
      <div className="rounded-3xl bg-white/10 px-6 py-7 text-center text-sm text-blue-100 ring-1 ring-white/20 backdrop-blur-xl">
        <p className="text-base font-bold text-white">Graph CMS Blog</p>
        <p className="mt-1">Technology, AI, business, and building products in public.</p>
        <nav aria-label="Footer" className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn-chip bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-blue-800">Home</Link>
          <Link href="/category/technology" className="btn-chip bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-blue-800">Technology</Link>
          <Link href="/category/ai" className="btn-chip bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-blue-800">AI</Link>
          <Link href="/category/business" className="btn-chip bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-blue-800">Business</Link>
        </nav>
      </div>
    </footer>
  </>
);

export default Layout;
