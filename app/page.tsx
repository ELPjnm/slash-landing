import type { CSSProperties } from "react";
import { Building2 } from "lucide-react";

import { WaitlistForm } from "@/components/waitlist-form";
import { Mark, Micro, ShieldMark } from "@/components/slash/marks";
import { AccessRing, Meter, PhoneShot } from "@/components/slash/phone";
import { Reveal } from "@/components/slash/reveal";
import { AmbientWash, SiteFooter } from "@/components/slash/site-frame";
import { SiteHeader } from "@/components/slash/site-header";

/* ── Section chrome ─────────────────────────────────────────────────── */

function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-6xl px-6 ${
        className ?? ""
      }`}
    >
      {children}
    </section>
  );
}

/** A bright bar sweeps across once and uncovers the words (globals.css). */
function Cut({ children }: { children: React.ReactNode }) {
  return (
    <span className="slash-cut">
      <span>{children}</span>
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  body,
  centered,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <Reveal className={centered ? "mx-auto max-w-2xl text-center" : undefined}>
      <Micro className="text-accent">{eyebrow}</Micro>
      <h2 className="slash-head mt-3 text-[clamp(28px,4.6vw,44px)]">
        <Cut>{title}</Cut>
      </h2>
      {body && (
        <p
          className={`mt-4 text-[16px] leading-relaxed text-ink-2 sm:text-[17px] ${
            centered ? "mx-auto max-w-[58ch]" : "max-w-[58ch]"
          }`}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}

/* ── Page data ──────────────────────────────────────────────────────── */

/**
 * The three claims the page is built on. They sit in the hero, above the
 * fold, because they are the whole pitch; the one section below them only
 * names the parts that deliver it.
 */
const tenets = [
  "$2.99 month",
  "We will never sell your data",
  "Block apps when you overspend",
];

/* ── Page ───────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AmbientWash />

      <SiteHeader />

      {/* ── 1 · Hero ──────────────────────────────────────────────── */}
      <Section className="pb-20 pt-6 sm:pb-28 sm:pt-10">
        {/* The text column is wide enough to hold "Slash enforces it." on
            one line at the headline's largest size; the phone is capped at
            its natural width, so the extra room costs it nothing. */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.16fr_0.84fr] lg:gap-8">
          <div>
            <Reveal delay={60}>
              <h1 className="slash-head text-[clamp(38px,7vw,64px)]">
                <Cut>
                  <span className="gradient-text">Slash your spending!</span>
                </Cut>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              {/* The deck, the tenets, and the form all share the form's
                  measure, so the left column reads as one stack. */}
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-2 sm:text-[19px]">
                Slash tracks your shopping and{" "}
                <span className="font-semibold text-foreground">
                  blocks the apps you choose
                </span>{" "}
                when you overspend. On your iPhone.
              </p>
            </Reveal>

            {/* The three claims, stated plainly. Each carries the app's own
                mark rather than a bullet, so the row reads as Slash talking. */}
            <Reveal delay={180}>
              <ul className="mt-7 max-w-md border-y border-rule">
                {tenets.map((tenet, i) => (
                  <li
                    key={tenet}
                    // SAFETY: CSSProperties has no index signature for custom properties; the one key is a valid CSS variable.
                    style={{ "--i": i } as CSSProperties}
                    className="slash-tenet flex items-center gap-3.5 border-t border-rule py-3.5 first:border-t-0"
                  >
                    <Mark size={16} />
                    <span className="font-display text-[16.5px] font-semibold tracking-tight sm:text-[17.5px]">
                      {tenet}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={240} id="waitlist" className="mt-7">
              <WaitlistForm />
            </Reveal>

            <Reveal delay={300}>
              <p className="slash-mono text-[11px] tracking-[0.12em] text-ink-3">
                IPHONE · IOS 17+ · LAUNCHING SOON
              </p>
            </Reveal>
          </div>

          <Reveal delay={140} className="flex justify-center lg:justify-end">
            <PhoneShot
              shot="home-healthy"
              width={318}
              priority
              alt="The Slash home screen: $47.00 spent of a $75.00 weekly cap, with the spending meter just past halfway."
            />
          </Reveal>
        </div>
      </Section>

      {/* ── 2 · What's inside ────────────────────────────────────── */}
      <Section className="py-16 sm:py-20">
        <SectionHead
          eyebrow="What's inside"
          title="A tracker and a block, in one app."
          body="Slash reads what you spend and acts on it. No manual logging. No dashboards."
          centered
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {/* Real-time spend tracking */}
          <Reveal className="slash-card-raised flex flex-col overflow-hidden p-6">
            <div className="relative flex justify-center py-4">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(179,136,255,0.14),transparent_65%)]" />
              <AccessRing
                label="Spent this week"
                value="$47.00"
                caption="of $75.00"
                progress={0.63}
                size={148}
              />
            </div>
            <h3 className="mt-6 font-display text-[18px] font-semibold tracking-tight">
              Real-time spend tracking
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              Every shopping charge lands in Slash within minutes, so what you
              see is what you have left.
            </p>
            <div className="mt-6">
              <Meter state="halfway" pct={63} size={9} />
              <div className="slash-mono mt-2 flex justify-between text-[10.5px] tracking-[0.1em] text-ink-3">
                <span>63% OF CAP</span>
                <span>RESETS SUN</span>
              </div>
            </div>
          </Reveal>

          {/* Screen Time blocking */}
          <Reveal
            delay={80}
            className="slash-card-raised flex flex-col overflow-hidden p-6"
          >
            <div className="relative flex justify-center py-4">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(179,136,255,0.14),transparent_65%)]" />
              <div className="relative grid h-[148px] w-[148px] place-items-center rounded-full border border-rule bg-surface/60">
                <svg
                  aria-hidden
                  viewBox="0 0 100 100"
                  className="slash-a6-ring pointer-events-none absolute -left-px -top-px size-[148px] -rotate-90 text-accent"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="49"
                    pathLength={100}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <ShieldMark size={82} className="slash-a6-shield text-accent" />
              </div>
            </div>
            <h3 className="mt-6 font-display text-[18px] font-semibold tracking-tight">
              Blocking you can&apos;t skip
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              Slash uses Apple Screen Time to shield the apps you picked. At 50%
              of your cap, a one-minute pause before you can open them. At 100%,
              they stay blocked until Sunday.
            </p>
            <div className="slash-a6-chips mt-6 flex flex-wrap gap-2">
              {["50% pause", "100% block", "Your picks only"].map((t) => (
                <span
                  key={t}
                  className="slash-mono rounded-full border border-rule bg-surface px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-ink-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Plaid */}
          <Reveal
            delay={160}
            className="slash-card-raised flex flex-col overflow-hidden p-6"
          >
            <div className="relative flex justify-center py-4">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(122,79,255,0.16),transparent_65%)]" />
              <div className="grid h-[148px] w-[148px] place-items-center rounded-full border border-rule bg-surface/60">
                <Building2
                  className="h-[70px] w-[70px] text-accent"
                  strokeWidth={1.25}
                />
              </div>
            </div>
            <h3 className="mt-6 font-display text-[18px] font-semibold tracking-tight">
              Bank connect via Plaid
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              Link your bank through Plaid. Slash gets read-only transactions,
              nothing more.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              {[
                "Read-only access",
                "No card numbers stored",
                "Disconnect any time",
              ].map((label) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-[13px] text-ink-2"
                >
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                  {label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* The whole trust story, in one line. */}
        <Reveal delay={220}>
          <p className="mx-auto mt-8 max-w-[70ch] text-center text-[14px] leading-relaxed text-ink-3">
            Slash is paid for by subscription. No ads, no data sales, no
            tracking. Delete everything from Settings. Read the full{" "}
            <a
              href="/privacy"
              className="text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
            >
              Privacy Policy
            </a>
            .
          </p>
        </Reveal>
      </Section>

      {/* ── 3 · Closing CTA ──────────────────────────────────────── */}
      <Section className="pb-20 pt-6 sm:pb-28">
        <Reveal className="relative overflow-hidden rounded-2xl border border-rule-strong bg-[image:var(--gradient-card)] px-6 py-16 text-center sm:px-10">
          <div className="slash-close-glow pointer-events-none absolute -top-32 left-1/2 h-80 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,79,255,0.30),transparent_65%)]" />
          <div className="relative flex flex-col items-center">
            <Mark size={44} className="slash-close-mark" />
            <h2 className="slash-head mt-6 text-[clamp(28px,4.8vw,46px)]">
              Set the cap. Slash does the rest.
            </h2>
            <p className="mt-4 text-[16px] text-ink-2 sm:text-[17px]">
              Get an email when Slash launches.
            </p>
            {/* Its own Reveal, so the Join cut plays when the form arrives
                rather than when the top of the card does. */}
            <Reveal className="slash-cta mt-8 flex w-full justify-center">
              <WaitlistForm />
            </Reveal>
            <p className="slash-mono mt-2 text-[11px] tracking-[0.12em] text-ink-3">
              IPHONE · IOS 17+ · $2.99/MO · LAUNCHING SOON
            </p>
          </div>
        </Reveal>
      </Section>

      <SiteFooter />
    </main>
  );
}
