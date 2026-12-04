import { useRouter } from 'next/router';
import { PostDetail, Categories, PostWidget, Author, Comments, CommentsForm, Loader } from '../../components';
import { getPosts, getPostDetails } from '../../services';
import { AdjacentPosts } from '../../sections';

const PostDetails = ({ post }) => {
  const router = useRouter();
  if (router.isFallback) return <Loader />;
  if (!post) return null;
  return (
    <div className="mx-auto max-w-7xl px-3 pb-8 pt-4 sm:px-6 sm:pt-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-1 lg:col-span-8">
          <PostDetail post={post} />
          {post.author && <Author author={post.author} />}
          <AdjacentPosts slug={post.slug} createdAt={post.createdAt} />
          <CommentsForm slug={post.slug} />
          <Comments slug={post.slug} />
        </div>
        <aside className="col-span-1 lg:col-span-4">
          <div className="relative top-32 lg:sticky">
            <PostWidget slug={post.slug} categories={(post.categories || []).map((category) => category.slug)} />
            <Categories />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PostDetails;

export async function getStaticProps({ params }) {
  const post = await getPostDetails(params.slug);
  if (!post) return { notFound: true, revalidate: 60 };
  return { props: { post }, revalidate: 60 };
}

export async function getStaticPaths() {
  const posts = await getPosts();
  return {
    paths: posts.map(({ node: { slug } }) => ({ params: { slug } })),
    fallback: 'blocking',
  };
}
