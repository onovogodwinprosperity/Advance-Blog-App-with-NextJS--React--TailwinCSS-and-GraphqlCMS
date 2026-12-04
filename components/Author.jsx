import Image from 'next/image';

const Author = ({ author }) => {
  if (!author) return null;
  return (
    <div className="card-3d relative mb-8 mt-16 rounded-[1.75rem] bg-white/15 p-8 pt-16 text-center shadow-xl shadow-blue-950/25 ring-1 ring-white/25 backdrop-blur-xl sm:p-10 sm:pt-16">
      <div className="absolute left-0 right-0 -top-10 flex justify-center">
        {author.photo?.url
          ? <Image alt={author.name} height={84} width={84} className="rounded-full ring-4 ring-white/70" src={author.photo.url} />
          : <span aria-hidden="true" className="grid h-[84px] w-[84px] place-items-center rounded-full bg-gradient-to-br from-pink-500 to-blue-600 text-3xl font-extrabold text-white ring-4 ring-white/70">{author.name?.charAt(0) || 'A'}</span>}
      </div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-300">Written by</p>
      <h3 className="card-depth mb-3 text-xl font-extrabold text-white">{author.name}</h3>
      <p className="mx-auto max-w-xl leading-relaxed text-blue-100">{author.bio}</p>
    </div>
  );
};

export default Author;
