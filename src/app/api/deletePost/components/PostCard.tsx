
// "use client";

// export type PostCardProps = {
//   title: string;
//   body: string;
//   image: string;
// };

// export default function PostCard({ title, body, image }: PostCardProps) {
//   return (
//     <article
//   className={`
//     bg-white
//     rounded-3xl
//     overflow-hidden
//     shadow-md
//     border
//     w-full
//     max-w-[460px]
//     flex
//     flex-col
//     transform
//     transition-all
//     duration-300
//     hover:scale-[1.03]
//     hover:shadow-2xl
//     hover:-translate-y-2
//   `}
// >
//   <div className="overflow-hidden">
//     <img
//       src={image}
//       className={`
//         w-full
//         h-64
//         object-cover
//         transition-all
//         duration-500
//         hover:scale-110
//       `}
//       alt={title}
//     />
//   </div>
//       <div className="px-8 py-6 flex flex-col flex-1 space-y-4">
//         <h3 className=" text-black font-semibold text-2xl line-clamp-2 leading-snug">
//           {title}
//         </h3>

//         <p className="text-lg text-gray-700 line-clamp-4 flex-1 leading-relaxed">
//           {body}
//         </p>

//         <div className="text-sm text-gray-500 flex items-center gap-2 pt-2">
//           <span>Apr 2025</span>•<span>5 min read</span>
//         </div>
//       </div>
//     </article>
//   );
// }


"use client";

import Link from "next/link";

export type PostCardProps = {
  id: string;
  title: string;
  body: string;
  image: string;
};

export default function PostCard({ id, title, body, image }: PostCardProps) {
  return (
    <Link href={`/posts/${id}`} className="block">
      <article
        className={`
          bg-white
          rounded-3xl
          overflow-hidden
          shadow-md
          border
          w-full
          max-w-[460px]
          flex
          flex-col
          transform
          transition-all
          duration-300
          hover:scale-[1.03]
          hover:shadow-2xl
          hover:-translate-y-2
          cursor-pointer
        `}
      >
        <div className="overflow-hidden">
          <img
            src={image}
            className={`
              w-full
              h-64
              object-cover
              transition-all
              duration-500
              hover:scale-110
            `}
            alt={title}
          />
        </div>

        <div className="px-8 py-6 flex flex-col flex-1 space-y-4">
          <h3 className="text-black font-semibold text-2xl line-clamp-2 leading-snug">
            {title}
          </h3>

          <p className="text-lg text-gray-700 line-clamp-4 flex-1 leading-relaxed">
            {body}
          </p>

          <div className="text-sm text-gray-500 flex items-center gap-2 pt-2">
            <span>Apr 2025</span>•<span>5 min read</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
