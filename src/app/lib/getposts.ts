// const GRADIENT_FALLBACK = encodeURI(
//   "data:image/svg+xml;utf8," +
//     `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 300'>
//         <defs>
//           <linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'>
//             <stop offset='0%' stop-color='#fff1f2'/>
//             <stop offset='50%' stop-color='#fff1f2'/>
//             <stop offset='100%' stop-color='#fffbeb'/>
//           </linearGradient>
//         </defs>
//         <rect width='500' height='300' fill='url(#grad)' />
//       </svg>`
// );

// // Improve query reliability
// function buildSearchQuery(title: string, body: string): string {
//   const base = `${title} ${body}`.toLowerCase();

//   if (base.includes("tech") || base.includes("code")) return "technology";
//   if (base.includes("nature")) return "nature";
//   if (base.includes("office")) return "workspace";
//   if (base.includes("life")) return "lifestyle";
//   if (base.includes("sun") || base.includes("light")) return "sunlight";
//   if (base.includes("car") || base.includes("drive")) return "car";
//   if (base.includes("food")) return "food";

//   return title.split(" ").slice(0, 3).join(" ") || "abstract";
// }

// async function fetchPexelsImage(query: string) {
//   const res = await fetch(
//     `https://api.pexels.com/v1/search?query=${query}&per_page=1`,
//     {
//       headers: { Authorization: process.env.PEXELS_API_KEY! },
//       cache: "no-store",
//     }
//   );

//   if (!res.ok) return null;

//   const data = await res.json();
//   return data?.photos?.[0]?.src?.large ?? null;
// }

// export async function fetchPosts() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const posts = await res.json();

//   const limited = posts.slice(0, 20);

//   const withImages = await Promise.all(
//     limited.map(async (post: any) => {
//       const query = buildSearchQuery(post.title, post.body);

//       const fetchedImg = await fetchPexelsImage(query);

//       const image = fetchedImg || GRADIENT_FALLBACK;

//       return { ...post, image };
//     })
//   );

//   return withImages;
// }

const GRADIENT_FALLBACK = encodeURI(
  "data:image/svg+xml;utf8," +
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 300'>
        <defs>
          <linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stop-color='#fff1f2'/>
            <stop offset='50%' stop-color='#fff1f2'/>
            <stop offset='100%' stop-color='#fffbeb'/>
          </linearGradient>
        </defs>
        <rect width='500' height='300' fill='url(#grad)' />
      </svg>`
);

// Improved query reliability + doctor/scientist images
function buildSearchQuery(title: string, body: string): string {
  const base = `${title} ${body}`.toLowerCase();

  // Doctor-related keywords
  if (
    base.includes("health") ||
    base.includes("doctor") ||
    base.includes("hospital") ||
    base.includes("medicine") ||
    base.includes("patient") ||
    base.includes("treatment")
  ) {
    return "doctor medical clinic healthcare";
  }

  // Scientist-related keywords
  if (
    base.includes("science") ||
    base.includes("research") ||
    base.includes("experiment") ||
    base.includes("lab") ||
    base.includes("chemical") ||
    base.includes("biology")
  ) {
    return "scientist laboratory research scientific";
  }

  if (base.includes("tech") || base.includes("code")) return "technology";
  if (base.includes("nature")) return "nature";
  if (base.includes("office")) return "office workspace";
  if (base.includes("life")) return "lifestyle people";
  if (base.includes("sun") || base.includes("light")) return "sunlight";
  if (base.includes("car") || base.includes("drive")) return "car";
  if (base.includes("food")) return "food";

  // Default fallback
  return "doctor scientist laboratory medical research";
}

async function fetchPexelsImage(query: string) {
  const res = await fetch(
    `https://api.pexels.com/v1/search?query=${query}&per_page=10`, // ⬅️ fetch more images
    {
      headers: { Authorization: process.env.PEXELS_API_KEY! },
      cache: "no-store",
    }
  );

  if (!res.ok) return null;

  const data = await res.json();

  const photos = data?.photos;

  if (!photos || photos.length === 0) return null;

  // ⬅️ pick a random image each time
  const randomIndex = Math.floor(Math.random() * photos.length);

  return photos[randomIndex]?.src?.large ?? null;
}

export async function fetchPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  const limited = posts.slice(0, 20);

  const withImages = await Promise.all(
    limited.map(async (post: any) => {
      const query = buildSearchQuery(post.title, post.body);

      const fetchedImg = await fetchPexelsImage(query);

      const image = fetchedImg || GRADIENT_FALLBACK;

      return { ...post, image };
    })
  );

  return withImages;
}
