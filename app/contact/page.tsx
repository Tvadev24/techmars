import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";

import { CONTACT_DETAILS, CONTACT_EMAILS, CONTACT_PHONES, OFFICES } from "@/app/core/data/navigation";
import { Grain, GridField } from "@/app/shared/backdrop/Backdrops";
import { Reveal, Stagger, StaggerItem } from "@/app/shared/motion/Reveal";
import { Breadcrumb } from "@/app/shared/ui/Breadcrumb";
import { Container, Eyebrow, Section } from "@/app/shared/ui/Layout";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to an engineer about your project. We reply within one working day.",
};

const CHANNELS = [
  ...CONTACT_EMAILS.map((channel, i) => ({
    Icon: Mail,
    label: i === 0 ? "Email" : i === 1 ? "Support" : "Mumbai Office",
    value: channel.label,
    href: channel.href,
  })),
  ...CONTACT_PHONES.map((channel, i) => ({
    Icon: Phone,
    label: i === 0 ? "Phone" : i === 1 ? "Alternate" : "UAE",
    value: channel.label,
    href: channel.href,
  })),
  { Icon: Clock, label: "Hours", value: CONTACT_DETAILS.hours, href: undefined },
  { Icon: MapPin, label: "Head office", value: CONTACT_DETAILS.address, href: undefined },
];

/** The office the embedded map points at. */
const MAP_OFFICE = OFFICES.find((office) => office.city === "Mumbai") ?? OFFICES[0];

const PROMISES = [
  "A reply from an engineer, not a sales inbox",
  "One working day, usually the same afternoon",
  "A rough architecture and number on the first call",
  "No retainer required to start a conversation",
];

/**
 * Contact page.
 *
 * Layout signature: a **console split** — a dark contact rail pinned on the
 * left against a full-height white form on the right. No hero band at all,
 * which is what makes this page feel unlike every other route in the site.
 */
export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-12">
        {/* Full-width hero background image container */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?q=80&w=1600&auto=format&fit=crop"
            alt="Techmars Engineering Consultation & Client Workspace"
            className="w-full h-full object-cover object-right opacity-100"
            suppressHydrationWarning
          />
          {/* Horizontal fade gradient: solid white behind text on the left, fading to transparent on the right */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_20%,rgba(255,255,255,0.7)_35%,transparent_55%)]" />
          {/* Vertical fade to blend smoothly */}
          <div className="absolute inset-0 bg-linear-to-b from-white/60 via-transparent to-white/90" />
        </div>

        <Grain />

        <Container className="relative">
          <div className="mb-12 flex flex-col gap-5">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
            <Reveal from="up">
              <Eyebrow>Get in touch</Eyebrow>
            </Reveal>
            <Reveal from="up" delay={0.06}>
              <h1 className="max-w-3xl text-display-lg sm:text-display-xl font-extrabold text-slate-900">
                Tell us what <br />
                <span className="bg-linear-to-r from-[#006B7D] to-[#00d2c4] bg-clip-text text-transparent">
                  you&apos;re building.
                </span>
              </h1>
            </Reveal>
            <Reveal from="up" delay={0.12}>
              <p className="max-w-xl text-lead text-ink-600">
                Every enquiry lands with an engineer who has shipped something like it before.
                You&apos;ll hear back within one working day.
              </p>
            </Reveal>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-8">
            {/* ── Dark contact rail ── */}
            <Reveal from="right" className="h-full flex flex-col">
              <div className="relative isolate overflow-hidden rounded-2xl bg-brand-950 p-6 sm:p-7 lg:p-8 h-full flex flex-col justify-between">
                <GridField tone="dark" className="opacity-60" />
                <Grain />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-brand-400/20 blur-3xl"
                />

                <div className="relative flex flex-col justify-between h-full gap-6">
                  <div>
                    <div className="flex flex-col gap-1.5">
                      <Eyebrow tone="light">Direct line</Eyebrow>
                      <p className="text-lead leading-snug font-medium text-white">
                        Prefer to skip the form? Call or email and you&apos;ll reach the same people.
                      </p>
                    </div>

                    <dl className="flex flex-col gap-4 border-t border-white/10 pt-5 mt-5">
                      {CHANNELS.map(({ Icon, label, value, href }) => (
                        <div key={label} className="flex gap-3">
                          <Icon
                            aria-hidden
                            className="mt-0.5 size-4 shrink-0 text-brand-300"
                            strokeWidth={1.7}
                          />
                          <div className="flex flex-col gap-0.5">
                            <dt className="text-xs font-semibold text-ink-400">{label}</dt>
                            <dd className="text-sm text-ink-200">
                              {href ? (
                                <a href={href} className="link-underline hover:text-white">
                                  {value}
                                </a>
                              ) : (
                                value
                              )}
                            </dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-white/10 pt-5">
                    <span className="text-eyebrow uppercase text-brand-200">What to expect</span>
                    <ul className="flex flex-col gap-2">
                      {PROMISES.map((promise) => (
                        <li key={promise} className="flex gap-2 text-xs sm:text-sm text-ink-300">
                          <span
                            aria-hidden
                            className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-300"
                          />
                          {promise}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* ── Form ── */}
            <Reveal from="left" delay={0.08} className="h-full flex flex-col">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Office ── */}
      <Section tone="muted" spacing="md" id="offices">
        <Container>
          <Stagger className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
            <StaggerItem from="up" className="flex flex-col gap-5">
              <Eyebrow>Where we are</Eyebrow>
              <h2 className="text-display-md sm:text-display-lg font-extrabold">
                Four offices, one delivery team.
              </h2>
              <p className="max-w-md text-lead text-ink-600">
                Engineering runs out of India, with client teams in the UAE and the US. Wherever
                the conversation starts, the people building your system are the ones you talk to.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {CONTACT_PHONES.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="link-underline font-semibold text-brand-500"
                  >
                    {phone.label}
                  </a>
                ))}
                {CONTACT_EMAILS.map((email) => (
                  <a
                    key={email.href}
                    href={email.href}
                    className="link-underline font-semibold text-brand-500"
                  >
                    {email.label}
                  </a>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem from="up">
              <div className="grid gap-4 sm:grid-cols-2">
                {OFFICES.map((office) => (
                  <div
                    key={`${office.city}-${office.country}`}
                    className="flex flex-col gap-4 border border-hairline bg-white p-6"
                  >
                    <span className="inline-flex size-10 items-center justify-center bg-brand-50 text-brand-500">
                      <Building2 aria-hidden className="size-5" strokeWidth={1.6} />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-base font-bold text-ink-900">
                        {office.city}, {office.country}
                      </h3>
                      {office.entity ? (
                        <p className="text-xs font-semibold text-ink-700">{office.entity}</p>
                      ) : null}
                      {office.address ? (
                        <p className="text-sm leading-relaxed text-ink-600">{office.address}</p>
                      ) : null}
                      {office.phone ? (
                        <a
                          href={office.phone.href}
                          className="link-underline w-fit text-sm font-semibold text-brand-500"
                        >
                          {office.phone.label}
                        </a>
                      ) : null}
                      {office.primary ? (
                        <span className="mt-1 w-fit bg-brand-50 px-2 py-0.5 text-2xs font-bold uppercase tracking-wider text-brand-600">
                          Head office
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </StaggerItem>
          </Stagger>

          {/* Interactive Embedded Google Map Container */}
          <div className="mt-12 relative h-[360px] sm:h-[440px] border border-slate-400 bg-white p-2 overflow-hidden">
            <iframe
              title={`Techmars ${MAP_OFFICE.city} Office Map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                MAP_OFFICE.mapQuery ?? `${MAP_OFFICE.city}, ${MAP_OFFICE.country}`,
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Floating Map Location Tag */}
            <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md border border-slate-400 px-3.5 py-2 flex items-center gap-2 text-xs font-bold text-slate-900 pointer-events-none">
              <span className="relative flex size-2.5">
                <span className="relative inline-flex rounded-full size-2.5 bg-teal-600" />
              </span>
              <span>
                {MAP_OFFICE.city}, {MAP_OFFICE.country}
              </span>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
