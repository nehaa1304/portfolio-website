import ServicePageTemplate from "../../../components/ServicePageTemplate";
import Image from "next/image";

// Placeholder gallery data based on prompt requirements
const gallery = [
  { name: "Whispers of the Vines", year: "2024", language: "English", genre: "Thriller", image: "/poster1.jpg" },
  { name: "Neon Nights", year: "2023", language: "English", genre: "Sci-Fi", image: "/poster2.jpg" },
  { name: "Echoes of the Past", year: "2024", language: "French", genre: "Drama", image: "/poster1.jpg" },
];

export default function FilmPosterPage() {
  return (
    <ServicePageTemplate
      title="FILM POSTER DESIGN"
      description="Designing cinematic film posters that tell a story before the movie even begins."
      listItems={[
        "Movie posters",
        "Character posters",
        "Teaser posters",
        "Official release posters",
        "Festival posters",
        "Alternative / concept posters",
        "Series posters",
        "Key art & promotional artwork",
        "Digital & theatrical formats"
      ]}
    >
      <div className="w-full mt-12 flex flex-col gap-12">
        <h3 className="font-display text-4xl font-bold text-[var(--accent)] text-center">Gallery</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((item, i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden hoverable shadow-xl cursor-none transition-transform duration-500 hover:-translate-y-4">
              <div className="relative w-full aspect-[2/3] bg-black/50">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h4 className="font-display text-2xl font-bold text-white mb-2">{item.name}</h4>
                <div className="flex gap-4 font-sans text-xs uppercase tracking-widest text-[var(--accent)]">
                  <span>{item.year}</span>
                  <span>{item.language}</span>
                  <span>{item.genre}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ServicePageTemplate>
  );
}
