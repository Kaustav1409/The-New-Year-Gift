import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Clock,
  Gamepad2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/components/design-system/tokens";
import { Container } from "@/components/design-system/Container";
import { CountdownBar } from "@/components/home/CountdownBar";
import { NewYearTimepiece } from "@/components/home/NewYearTimepiece";
import {
  CelestialHaloRings,
  FestiveHeroDecor,
} from "@/components/newyear/FestiveAtmosphereDecor";
import {
  CornerFiligree,
  KeepsakeSeal2027,
} from "@/components/newyear/LuxuryAtelierMotifs";
import { StyledLink } from "@/components/ui/Link";
import { NEW_YEAR_FRAMES } from "@/lib/social/frameCatalog";

const STUDIO_INDEX = [
  {
    index: "01",
    href: "/create",
    title: "Digital Gift Creator",
    eyebrow: "Personalized Keepsake",
    description:
      "Compose a cinematic New Year 2027 letter with photos, custom styling, music, scheduled reveal, passcode privacy, and a shareable link or QR code.",
  },
  {
    index: "02",
    href: "/social-studio",
    title: "Social Media Studio",
    eyebrow: "16 Designer Frames",
    description:
      "Design Instagram Stories, Posts, Reel covers, WhatsApp Status cards, and 2027 countdown posters with real PNG & JPEG export.",
  },
  {
    index: "03",
    href: "/gif-video-maker",
    title: "Animated Greeting & GIF Studio",
    eyebrow: "GIF & Video Export",
    description:
      "Create animated New Year greetings with fireworks, confetti, countdown energy, and your own photos — exported straight from your browser.",
  },
  {
    index: "04",
    href: "/capsule",
    title: "New Year Memory Capsule",
    eyebrow: "2026 → 2027 Vault",
    description:
      "Preserve your favorite 2026 memories, proudest achievements, reflections, and 2027 predictions in a private revealable keepsake.",
  },
] as const;

const PLAY_AND_CONNECT = [
  {
    href: "/games",
    title: "New Year Games",
    detail:
      "6 real browser games: Trivia, Countdown Reaction, Word Scramble, Firework Grid, Memory Match & Party Bingo.",
  },
  {
    href: "/wish-wall",
    title: "Public Wish Wall",
    detail:
      "Read and share anonymous or signed wishes for 2027 — strictly separated from private gifts.",
  },
  {
    href: "/resolutions",
    title: "Resolution Studio",
    detail:
      "Turn 2027 intentions into trackable milestones and export a shareable visual goal card.",
  },
  {
    href: "/groups",
    title: "Group Celebration Rooms",
    detail:
      "Open a shared room code for friends and family wishes, memories, and midnight celebration.",
  },
] as const;

const PREVIEW_FRAMES = [
  NEW_YEAR_FRAMES[0],
  NEW_YEAR_FRAMES[5],
  NEW_YEAR_FRAMES[15],
].filter((f): f is NonNullable<typeof f> => Boolean(f));

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    title: "No Account Required",
    body: "Create, publish, and open gifts immediately — no sign-up walls or mandatory profiles.",
  },
  {
    icon: Lock,
    title: "Optional Passcode Lock",
    body: "Protect personal letters and photos with a private passcode verified server-side.",
  },
  {
    icon: CalendarClock,
    title: "Scheduled Midnight Reveal",
    body: "Set the exact date and time your keepsake unlocks so it opens right on cue.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* ACT I — MIDNIGHT OPENING (Asymmetric Editorial Hero + Living Luxury Hourglass) */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
        <FestiveHeroDecor />
        <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="space-y-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-champagne-gold/90">
              New Year 2027 Edition · Zero Account Required
            </p>

            <div className="space-y-4">
              <p className="font-script text-3xl text-metallic-gold sm:text-4xl">
                Cheers to 2027
              </p>
              <h1 className="font-display text-5xl leading-[1.01] font-semibold tracking-[-0.02em] text-snow-white sm:text-6xl lg:text-[4.65rem]">
                Welcome 2027 with something they will{" "}
                <span className="ny-text-shimmer italic">actually keep.</span>
              </h1>
              <p className="font-headline text-xl font-normal tracking-wide text-champagne-gold/95 sm:text-2xl">
                {BRAND.tagline}
              </p>
              <p className="max-w-xl font-serif text-lg leading-relaxed text-soft-silver/90 sm:text-xl">
                Move beyond a copy-pasted midnight text. Craft personalized New Year
                digital gifts, time capsules, animated GIFs, social posts, and playable
                party games — delivered via one private, unforgettable link.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <StyledLink
                href="/create"
                variant="pill-primary"
                size="lg"
                className="ny-shimmer-cta font-semibold text-obsidian-black"
              >
                Create Your New Year Gift
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </StyledLink>
              <StyledLink
                href="/experiences"
                variant="pill"
                size="lg"
                className="ny-glass"
              >
                Explore New Year Experiences
              </StyledLink>
              <StyledLink
                href="/games"
                variant="nav"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-luminous-turquoise hover:text-snow-white"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                Play New Year Games
              </StyledLink>
            </div>

            <CountdownBar className="max-w-xl" />
          </div>

          <div className="relative flex flex-col items-center justify-center">
            <CelestialHaloRings />
            <NewYearTimepiece targetYear={2027} />
            <p className="relative z-10 mt-2 text-center font-mono text-[11px] uppercase tracking-[0.24em] text-soft-silver/70">
              Move pointer to tilt · Real-time midnight timepiece
            </p>
          </div>
        </Container>
      </section>

      {/* ACT II — WARM IVORY ATELIER (Deliberate Light-vs-Dark Editorial Contrast) */}
      <section className="relative z-10 border-y border-[#121626]/10 bg-gradient-to-b from-[#F8F3E8] via-[#F4ECE0] to-[#EFE6D6] py-20 text-[#121626] sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_32px_70px_-28px_rgba(18,22,38,0.42)]">
              <Image
                src="/images/keepsake-gift-box.jpg"
                alt="Velvet keepsake gift box tied with a brushed champagne satin ribbon beside warm candlelight"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#4B4E5E]">
              Digital Keepsake Atelier · Edition 2027
            </p>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A692C]">
                The Philosophy
              </p>
              <h2 className="font-display text-4xl leading-[1.08] font-semibold text-[#121626] sm:text-5xl">
                A memory lingers long after midnight fades.
              </h2>
            </div>

            <div className="divide-y divide-[#121626]/14 border-y border-[#121626]/14">
              {[
                {
                  num: "I",
                  title: "One Moment, Not a Hundred Messages",
                  body: "When the clock strikes twelve, everyone receives the same forwarded graphic. A personal memory gift stops time for the person reading it.",
                },
                {
                  num: "II",
                  title: "Create in Minutes, No Login Needed",
                  body: "Pick an experience, add your words and photos, choose midnight music or animation, and publish straight to a private link or QR code.",
                },
                {
                  num: "III",
                  title: "Built for Privacy & Permanence",
                  body: "Optional passcode lock, scheduled midnight reveal, and download-ready keepsakes ensure every private memory stays yours.",
                },
              ].map((chapter) => (
                <div key={chapter.num} className="grid grid-cols-[2.25rem_1fr] gap-4 py-5">
                  <span className="font-display text-lg text-[#8A692C]">
                    {chapter.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-headline text-xl text-[#121626]">
                      {chapter.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3E4152]">
                      {chapter.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ACT III — CRYSTAL ARCHIVE & SIGNATURE STUDIOS (Hairline Editorial Index, Not Card Spam) */}
      <section id="experiences" className="relative z-10 py-24 sm:py-28">
        <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-champagne-gold">
                Signature Studios
              </p>
              <h2 className="font-display text-4xl leading-[1.08] font-semibold text-snow-white sm:text-5xl">
                Every way to celebrate 2027.
              </h2>
              <p className="font-serif text-lg leading-relaxed text-soft-silver/85">
                Four craft-focused studios designed around real output — private
                keepsake links, exact-size social graphics, animated GIFs, and
                time-locked memory vaults.
              </p>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-champagne-gold/25 shadow-[0_30px_70px_-28px_rgba(4,6,14,0.92)]">
              <Image
                src="/images/keepsake-wish-jar.jpg"
                alt="Handcrafted crystal jar holding rolled ivory New Year wishes illuminated by warm golden lights"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <StyledLink
              href="/experiences"
              variant="nav"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-champagne-gold hover:text-snow-white"
            >
              View all experiences
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </StyledLink>
          </div>

          <div className="divide-y divide-champagne-gold/18 border-y border-champagne-gold/18 lg:col-span-7">
            {STUDIO_INDEX.map((studio) => (
              <Link
                key={studio.href}
                href={studio.href}
                className="group flex flex-col gap-3 py-8 transition-colors duration-200 hover:bg-[#10182B]/35 sm:flex-row sm:items-start sm:justify-between sm:px-5"
              >
                <div className="space-y-2 sm:max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-champagne-gold">
                      {studio.index}
                    </span>
                    <span className="h-px w-6 bg-champagne-gold/35" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-soft-silver/70">
                      {studio.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-headline text-3xl font-normal text-snow-white transition-colors group-hover:text-metallic-gold sm:text-4xl">
                    {studio.title}
                  </h3>
                  <p className="font-serif text-lg leading-relaxed text-soft-silver/82">
                    {studio.description}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-champagne-gold/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-gold transition-all group-hover:border-metallic-gold group-hover:bg-champagne-gold group-hover:text-obsidian-black">
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ACT IV — REAL KEEPSAKE PREVIEW (Pearl & Ivory Contrast Chapter) */}
      <section className="relative z-10 border-y border-[#121626]/10 bg-[#F6F0E4] py-20 text-[#121626] sm:py-24">
        <Container className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A692C]">
                Real Preview
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#121626] sm:text-5xl">
                Crafted like a keepsake, not a template.
              </h2>
            </div>
            <Link
              href="/social-studio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24193E] underline-offset-4 hover:underline"
            >
              Browse all 16 frames
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Real sample keepsake letter preview */}
            <div className="relative overflow-hidden rounded-2xl border border-[#121626]/12 bg-[#FFFDF9] p-8 shadow-[0_24px_60px_-28px_rgba(18,22,38,0.28)] sm:p-11 lg:col-span-6">
              <CornerFiligree color="#8A692C" className="opacity-35" />
              <div className="relative flex items-start justify-between gap-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7767C8]">
                  Sample Keepsake Letter
                </p>
                <KeepsakeSeal2027 size="sm" label="2027" sublabel="SEAL" />
              </div>
              <h3 className="relative mt-3 font-display text-3xl font-semibold text-[#121626]">
                Dearest Maya,
              </h3>
              <p className="relative mt-4 font-serif text-lg leading-7 text-[#2A2F42] sm:text-xl">
                Before the clock turns to 2027, I wanted to pause and keep our
                favorite memories in one place — the midnight drives, the honest
                talks, and every small laugh that made this year brighter.
              </p>
              <div className="relative mt-7 flex items-center justify-between border-t border-[#121626]/12 pt-5">
                <p className="font-script text-3xl text-[#24193E]">
                  With gratitude, Aarav
                </p>
                <span className="rounded-full border border-[#8A692C]/40 bg-[#F6F0E4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#121626]">
                  New Year 2027
                </span>
              </div>
            </div>

            {/* Real frame style previews directly from FRAME_CATALOG */}
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
              {PREVIEW_FRAMES.map((frame) => (
                <Link
                  key={frame.id}
                  href={`/social-studio?frame=${encodeURIComponent(frame.id)}`}
                  style={{
                    background: `linear-gradient(155deg, ${frame.bg1} 0%, ${frame.bg2} 55%, ${frame.bg3} 100%)`,
                    color: frame.text,
                  }}
                  className="ny-hover-card flex flex-col justify-between rounded-2xl border border-[#121626]/15 p-5 shadow-lg"
                >
                  <div className="space-y-2">
                    <span
                      style={{ color: frame.accent }}
                      className="block font-mono text-[10px] uppercase tracking-[0.2em]"
                    >
                      {frame.category}
                    </span>
                    <div
                      style={{ borderColor: `${frame.accent}55` }}
                      className="my-3 rounded-xl border p-3 text-center"
                    >
                      <p
                        style={{ color: frame.accent }}
                        className="font-display text-2xl font-semibold"
                      >
                        2027
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="font-headline text-lg leading-tight">
                      {frame.name}
                    </p>
                    <p className="text-[11px] opacity-75">{frame.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ACT V — PLAY, WISH & HONEST PRIVACY PROMISE */}
      <section className="relative z-10 py-20 sm:py-24">
        <Container className="space-y-14">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-luminous-turquoise">
              Interactive Celebration
            </p>
            <h2 className="font-display text-3xl font-semibold text-snow-white sm:text-5xl">
              Play together. Wish together. Enter 2027 together.
            </h2>
          </div>

          <div className="grid gap-x-8 gap-y-8 border-t border-champagne-gold/18 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PLAY_AND_CONNECT.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between border-b border-champagne-gold/15 pb-6 transition-colors hover:border-metallic-gold"
              >
                <div className="space-y-2.5">
                  <h3 className="font-headline text-2xl font-normal text-snow-white transition-colors group-hover:text-metallic-gold">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-soft-silver/78">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-champagne-gold">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="grid gap-6 pt-4 md:grid-cols-3">
            {TRUST_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-champagne-gold"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="font-headline text-lg text-snow-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-soft-silver/78 sm:text-sm">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing Invitation */}
          <div className="ny-glass-luxe relative rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20">
            <CornerFiligree className="opacity-40" />
            <div className="relative mx-auto max-w-2xl space-y-6">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-champagne-gold">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Before the Clock Strikes Twelve
              </p>
              <h2 className="font-display text-4xl font-semibold text-snow-white sm:text-5xl">
                Make someone smile the moment 2027 begins.
              </h2>
              <p className="font-script text-3xl text-metallic-gold">
                Give a memory they will treasure
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <StyledLink
                  href="/create"
                  variant="pill-primary"
                  size="lg"
                  className="ny-shimmer-cta font-semibold text-obsidian-black"
                >
                  Create Your New Year Gift
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </StyledLink>
                <StyledLink
                  href="/countdown"
                  variant="pill"
                  size="lg"
                  className="ny-glass"
                >
                  Open Midnight Countdown
                </StyledLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
