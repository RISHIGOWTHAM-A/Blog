export const PEXELS_API_KEY =
  "CdMwrjxDoAX5YaimGXGTJhy9JhDQ7iResJ0Su779vtY9KAlFm6DefXXI";

export async function getPexelsImage(query: string) {
  const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=1`, {
    headers: {
      Authorization: PEXELS_API_KEY,
    },
    next: { revalidate: 3600 }, // cache 1h
  });

  const data = await res.json();
  return data.photos?.[0]?.src?.large || "";
}
