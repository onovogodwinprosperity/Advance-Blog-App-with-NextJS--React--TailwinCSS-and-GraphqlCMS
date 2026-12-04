import Header from './Header';

const Layout = ({ children }) => (
  <>
    <div className="bg-orbs" aria-hidden="true"><span /><span /><span /></div>
    <Header />
    <main>{children}</main>
    <footer className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6">
      <div className="rounded-3xl bg-white/10 px-6 py-6 text-center text-sm text-blue-100 ring-1 ring-white/20 backdrop-blur-xl">
        <p className="font-semibold text-white">Graph CMS Blog</p>
        <p className="mt-1">Technology, AI, business, and building products in public.</p>
      </div>
    </footer>
  </>
);

export default Layout;
