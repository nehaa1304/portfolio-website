import HomeClient from "../components/HomeClient";
import { client } from "../sanity/client";

export default async function Home() {
  let posters = [];
  try {
    posters = await client.fetch(`
      *[_type == "poster"] | order(_createdAt desc) {
        _id,
        name,
        category,
        image
      }
    `);
  } catch (error) {
    console.warn("Sanity fetch failed (likely using placeholder projectId). Using fallback data.");
  }

  return <HomeClient posters={posters} />;
}
