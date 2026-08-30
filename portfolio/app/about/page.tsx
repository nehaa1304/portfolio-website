import RevealText from "../../components/RevealText";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 px-6 max-w-7xl mx-auto flex flex-col gap-32 pb-32">
      {/* Intro */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center">
        <RevealText 
          text="JASWIN" 
          type="word" 
          className="font-display text-[15vw] leading-none font-bold text-[var(--accent)]" 
        />
        <div className="mt-8 text-center max-w-3xl">
          <RevealText 
            text="Creative Director & Full-Stack Designer dedicated to crafting digital experiences that wow."
            type="letter"
            className="font-sans text-xl md:text-3xl text-[var(--text-color)] font-light leading-relaxed justify-center"
            delay={0.5}
          />
        </div>
      </section>

      {/* Specialties */}
      <section className="flex flex-col gap-8">
        <RevealText 
          text="Areas that I'm specialized in :"
          type="letter"
          className="font-display text-4xl text-[var(--primary)] font-bold mb-4"
        />
        <ul className="flex flex-col gap-6 pl-4 border-l-2 border-[var(--secondary)]">
          {["Film Poster", "Branding & Visual Identity", "Graphic Design", "Motion Design", "Social Media Design"].map((item, i) => (
            <li key={i}>
              <RevealText text={item} type="word" className="font-display text-3xl md:text-5xl text-[var(--text-color)]" delay={0.2} />
            </li>
          ))}
        </ul>
      </section>

      {/* Bio */}
      <section className="max-w-4xl bg-[var(--secondary)] p-12 rounded-3xl">
        <RevealText 
          text="I am passionate freelancer designer focused on turning complex problems into elegant, dynamic visual solutions. From deep branding systems to cinematic motion graphics, I believe in design that speaks."
          type="letter"
          className="font-sans text-2xl leading-loose text-[var(--text-color)]"
        />
      </section>
    </div>
  );
}
