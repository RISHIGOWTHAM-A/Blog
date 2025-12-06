// import PostCard from "./PostCard";

// export default function PostsGrid({ posts }: { posts: any[] }) {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-gradient-to-br from-rose-50 via-rose-50 to-amber-50 px-6 rounded-lg">
//       {posts.map((post) => (
//         <PostCard
//           key={post.id}
//           title={post.title}
//           body={post.body}
//           image={post.image}
//         />
//       ))}
//     </div>
//   );
// }

import PostCard from "./PostCard";

export default function PostsGrid({ posts }: { posts: any[] }) {
  return (
    <section className="w-full flex justify-center">
      <div
        className="
          w-full 
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-10
          px-6 md:px-10 lg:px-12
          py-16
          bg-gradient-to-br 
          from-rose-50 
          via-rose-50 
          to-amber-50
         
        "
      >
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}      // ✅ REQUIRED
            title={post.title}
            body={post.body}
            image={post.image}
          />
        ))}
      </div>
    </section>
  );
}


