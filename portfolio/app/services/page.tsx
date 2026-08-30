import RevealText from "../../components/RevealText";
import Link from "next/link";
import Image from "next/image";
import { Film, Hexagon, PenTool, LayoutTemplate } from "lucide-react";

const services = [
  {
    title: "Film Poster Design",
    link: "/services/film-poster",
    icon: <Film className="w-6 h-6 mb-2 text-[var(--accent)]" />,
    image: "/poster1.jpg"
  },
  {
    title: "Branding",
    link: "/services/branding",
    icon: <Hexagon className="w-6 h-6 mb-2 text-[var(--accent)]" />,
    image: "/poster2.jpg"
  },
  {
    title: "Graphic Design",
    link: "/services/graphic-design",
    icon: <PenTool className="w-6 h-6 mb-2 text-[var(--accent)]" />,
    image: "/poster1.jpg"
  },
  {
    title: "Poster Design",
    link: "/services/poster",
    icon: <LayoutTemplate className="w-6 h-6 mb-2 text-[var(--accent)]" />,
    image: "/poster2.jpg"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 px-6 max-w-7xl mx-auto flex flex-col gap-16 pb-32">
      <div className="text-center">
        <RevealText 
          text="FROM IDEA TO IMPACT" 
          type="word" 
          className="font-display text-5xl md:text-7xl font-bold text-[var(--text-color)] justify-center" 
        />
        <h3 className="font-sans text-xl text-[var(--primary)] uppercase tracking-widest mt-6">
          My Services :
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <Link href={service.link} key={index} className="group hoverable">
            {/* Outer Square */}
            <div className="bg-[var(--secondary)] rounded-3xl p-4 aspect-square flex flex-col transition-all duration-300 hover:scale-105 hover:bg-[var(--primary)]">
              {/* Inner Square (Image) */}
              <div className="relative w-full flex-grow rounded-2xl overflow-hidden mb-4 bg-black/50">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                />
              </div>
              
              {/* Bottom Info */}
              <div className="flex flex-col items-center pb-2">
                {service.icon}
                <h4 className="font-display text-lg font-bold text-[var(--text-color)] text-center">
                  {service.title}
                </h4>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
