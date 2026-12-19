import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = createMetadata({
  title: "Architecture, Interior Design & Construction",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, #164438 0%, #00271f 50%, #001a14 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-5 border border-gold/15 md:inset-10"
      />

      <div className="site-container relative z-10 text-center">
        <p className="eyebrow mb-8">
          NUOVO Construction Services
        </p>

        <h1 className="display-heading">
          Spaces Beyond
          <span className="gold-text block italic">
            Imagination.
          </span>
        </h1>

        <div className="mx-auto my-8 h-px w-16 bg-gold/60" />

        <p className="mx-auto max-w-xl text-sm tracking-wide text-ivory/65 md:text-base">
          Architecture. Interior Design. Construction.
        </p>
      </div>
    </section>
  );
}