import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/design-system/Container";

const EXPERIENCES = [
  {
    index: "01",
    href: "/create",
    title: "Digital Gift Creator",
    category: "Gifting",
    description:
      "Create a personalized multi-stage New Year 2027 letter with photos, wishes, custom audio, passcode lock, scheduled reveal, and QR code.",
  },
  {
    index: "02",
    href: "/social-studio",
    title: "Social Media Studio",
    category: "Design",
    description:
      "Craft Instagram Stories, Posts, Reel covers, WhatsApp Status cards, and 2027 countdown posters with exact-pixel PNG/JPEG export.",
  },
  {
    index: "03",
    href: "/gif-video-maker",
    title: "Animated Greeting & GIF Studio",
    category: "Animation",
    description:
      "Build animated New Year greetings with fireworks, confetti, countdown energy, and custom photos — exported directly as GIF or video.",
  },
  {
    index: "04",
    href: "/games",
    title: "New Year Games Hub",
    category: "Play",
    description:
      "Play Trivia, Countdown Reaction Challenge, Word Challenge, Firework Puzzle, New Year Bingo, and Memory Match right in your browser.",
  },
  {
    index: "05",
    href: "/capsule",
    title: "New Year Memory Capsule",
    category: "Memories",
    description:
      "Seal your 2026 reflections, achievements, highlights, and 2027 predictions into a shareable time capsule.",
  },
  {
    index: "06",
    href: "/wish-wall",
    title: "New Year Wish Wall",
    category: "Community",
    description:
      "Explore or share wishes for 2027 — signed or anonymous — with moderation and report actions.",
  },
  {
    index: "07",
    href: "/resolutions",
    title: "Resolution & Goal Creator",
    category: "Intentions",
    description:
      "Organize 2027 goals across Learning, Career, Fitness, Creativity, Relationships, and Travel, then export a visual goal card.",
  },
  {
    index: "08",
    href: "/groups",
    title: "Group Celebration Rooms",
    category: "Together",
    description:
      "Create a shared session code where friends and family can add wishes, 2026 memories, and celebrate together.",
  },
  {
    index: "09",
    href: "/countdown",
    title: "Countdown & Midnight Celebration",
    category: "Live",
    description:
      "Full-screen timezone-aware countdown to 2027 with the Living Luxury Hourglass, fireworks bursts, and user-controlled chimes.",
  },
] as const;

export default function ExperiencesPage() {
  return (
    <div className="relative z-10 py-14 sm:py-20">
      <Container className="space-y-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-champagne-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              New Year 2027 Explorer
            </p>
            <h1 className="font-display text-4xl leading-[1.05] font-semibold text-snow-white sm:text-6xl">
              Every New Year experience, curated in one place.
            </h1>
            <p className="max-w-xl font-serif text-lg leading-relaxed text-soft-silver/88 sm:text-xl">
              From private keepsake gifts to real GIF exports, social media designs,
              playable party games, and midnight countdown celebrations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-champagne-gold/25">
              <Image
                src="/images/keepsake-gift-box.jpg"
                alt="Velvet keepsake box with satin champagne ribbon"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-champagne-gold/25">
              <Image
                src="/images/keepsake-wish-jar.jpg"
                alt="Crystal jar holding illuminated New Year wishes"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="divide-y divide-champagne-gold/16 border-y border-champagne-gold/16">
          {EXPERIENCES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group grid items-center gap-4 py-7 transition-colors hover:bg-[#10182B]/40 md:grid-cols-[4rem_11rem_1fr_auto] md:px-5"
            >
              <span className="font-mono text-xs text-champagne-gold">
                {item.index}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-luminous-turquoise">
                {item.category}
              </span>
              <div className="space-y-1">
                <h2 className="font-headline text-2xl font-normal text-snow-white transition-colors group-hover:text-metallic-gold">
                  {item.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-soft-silver/80">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 justify-self-start rounded-full border border-champagne-gold/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-gold transition-all group-hover:border-metallic-gold group-hover:bg-champagne-gold group-hover:text-obsidian-black md:justify-self-end">
                Launch
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
