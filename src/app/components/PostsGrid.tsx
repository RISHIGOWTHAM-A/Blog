import PostCard from "./PostCard";

export default function PostsGrid({ posts }: { posts: any[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-linear-to-br from-rose-50 via-rose-50 to-amber-50 px-6 rounded-lg">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          title={post.title}
          body={post.body}
          image={post.image}
        />
      ))}
    </div>
  );
}
