import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Menu, X, Phone, Mail, MapPin, ArrowRight, ArrowLeft, ShieldCheck, BadgeCheck,
  Receipt, Clock, Wrench, Search, MessageSquareQuote, Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ServiceLanding } from "@/data/serviceLandings";

const stats = [
  { value: "23′", label: "μέση απόκριση" },
  { value: "41.000+", label: "ολοκληρωμένες εργασίες" },
  { value: "4,8/5", label: "μέση βαθμολογία" },
  { value: "365", label: "ημέρες κάλυψης" },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Ελεγμένοι τεχνικοί",
    body: "Κάθε τεχνικός περνά έλεγχο στοιχείων, άδειας και προϋπηρεσίας πριν δεχθεί την πρώτη εργασία.",
  },
  {
    icon: Receipt,
    title: "Διαφανείς τιμές",
    body: "Η προσφορά που συμφωνείτε είναι η τιμή που πληρώνετε. Καμία χρέωση-έκπληξη, νόμιμη απόδειξη πάντα.",
  },
  {
    icon: Clock,
    title: "Άνθρωποι, όχι ρομπότ",
    body: "Η ομάδα υποστήριξης απαντά 24 ώρες το 24ωρο και παρακολουθεί την εργασία μέχρι το τέλος.",
  },
  {
    icon: Sparkles,
    title: "Η εμπιστοσύνη σας, προτεραιότητά μας",
    body: "Κάθε εργασία πραγματοποιείται με συνέπεια, επαγγελματισμό και σεβασμό στον χώρο σας.",
  },
];

const neighborhoods = [
  "Αθήνα - κέντρο", "Κολωνάκι", "Παγκράτι", "Κυψέλη", "Πατήσια", "Σεπόλια",
  "Γαλάτσι", "Ζωγράφου", "Καισαριανή", "Βύρωνας", "Χολαργός", "Παπάγου",
  "Νέα Σμύρνη", "Καλλιθέα", "Μοσχάτο", "Άλιμος", "Ηλιούπολη", "Δάφνη",
  "Περιστέρι", "Ιλίσια", "Αιγάλεω", "Καματερό", "Πετρούπολη", "Χαϊδάρι",
  "Χαλάνδρι", "Βριλήσσια", "Αγία Παρασκευή", "Μαρούσι", "Κηφισιά", "Νέα Ιωνία",
  "Νέα Φιλαδέλφεια", "Ηράκλειο", "Λυκόβρυση", "Πεύκη", "Φιλοθέη", "Ψυχικό",
  "Πειραιάς", "Νίκαια", "Κερατσίνι", "Κορυδαλλός", "Γλυφάδα", "Βούλα",
  "Βουλιαγμένη", "Παλαιό Φάληρο", "Αργυρούπολη", "Ελληνικό", "Άγιος Δημήτριος",
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-ink">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Wrench className="h-4.5 w-4.5" strokeWidth={2.2} />
      </span>
      <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
        24<span className="text-primary">oresmastoremata</span>
      </span>
    </Link>
  );
}

export function ServiceLandingPage({ landing }: { landing: ServiceLanding }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const quoteHref = `/prosfores?service=${encodeURIComponent(landing.service)}`;

  const process = [
    {
      icon: MessageSquareQuote,
      title: "Περιγράφετε τι χρειάζεστε",
      body: "Λέτε μας τι θέλετε και σε ποια γειτονιά της Αθήνας. Χωρίς εγγραφή, χωρίς πίεση.",
    },
    {
      icon: Search,
      title: "Σας βρίσκουμε τεχνικό",
      body: "Επιλέγουμε ελεγμένο τεχνικό της περιοχής σας και κλείνετε ραντεβού άμεσα, ακόμη και αυθημερόν.",
    },
    {
      icon: BadgeCheck,
      title: "Εργασία με εγγύηση",
      body: "Σαφή τιμή πριν την έναρξη, νόμιμη απόδειξη και εγγύηση στην ολοκληρωμένη εργασία.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <Logo />
          <nav className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-muted-foreground lg:flex">
            <a href="#ypiresies" className="whitespace-nowrap transition hover:text-foreground">Εργασίες</a>
            <a href="#poreia" className="whitespace-nowrap transition hover:text-foreground">Πώς λειτουργεί</a>
            <a href="#perioxes" className="whitespace-nowrap transition hover:text-foreground">Περιοχές</a>
            <a href="#faq" className="whitespace-nowrap transition hover:text-foreground">Ερωτήσεις</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="tel:6934019617" className="hidden text-base font-semibold text-foreground transition hover:text-primary sm:block">
              6934019617
            </a>
            <a
              href={quoteHref}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {landing.ctaLabel}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground transition hover:bg-accent lg:hidden"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border/70 bg-background px-6 py-3 lg:hidden">
            {[
              { href: "#ypiresies", label: "Εργασίες" },
              { href: "#poreia", label: "Πώς λειτουργεί" },
              { href: "#perioxes", label: "Περιοχές" },
              { href: "#faq", label: "Ερωτήσεις" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border/50 py-3.5 text-base font-medium text-foreground transition last:border-0 hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="bg-ink py-12 text-ink-foreground lg:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-foreground/80">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              {landing.badge} • Άμεση διαθεσιμότητα ραντεβού
            </span>
            <h1 className="mt-6 font-display text-3xl leading-[1.1] sm:text-4xl lg:text-5xl">
              {landing.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-foreground/70">
              {landing.heroText}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={quoteHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:6934019617"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-ink-foreground transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> Καλέστε μας — 6934019617
              </a>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl text-primary sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs text-ink-foreground/60 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICES */}
      <section id="ypiresies" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">{landing.sectionLabel}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{landing.sectionTitle}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{landing.sectionBody}</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {landing.jobs.map((j) => (
              <div key={j.label} className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                  <j.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base">{j.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{j.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={quoteHref}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="poreia" className="border-y border-border bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΠΩΣ ΛΕΙΤΟΥΡΓΕΙ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Από το αίτημα στη λύση, σε 3 βήματα</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {process.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-border bg-card p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                    <p.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-3xl text-primary/30">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-base">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section id="perioxes" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΠΕΡΙΟΧΕΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{landing.areasTitle}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Το δίκτυο καλύπτει το κέντρο της Αθήνας και όλη την Αττική. Αν δεν βλέπετε την
              περιοχή σας, ρωτήστε μας στο 6934019617.
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {neighborhoods.map((n) => (
              <li key={n} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GUARANTEES */}
      <section className="border-y border-border bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΓΓΥΗΣΗ ΠΟΙΟΤΗΤΑΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Γιατί να εμπιστευτείτε το δίκτυό μας</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {guarantees.map((g) => (
              <div key={g.title} className="rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                  <g.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-base">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΡΩΤΗΣΕΙΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{landing.faqTitle}</h2>
            <p className="mt-4 text-muted-foreground">
              Δεν βρίσκετε αυτό που ψάχνετε; Καλέστε μας στο 6934019617.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {landing.faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl">{landing.ctaTitle} Άμεσο ραντεβού.</h2>
            <p className="mt-4 leading-relaxed text-ink-foreground/70">{landing.ctaText}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a
              href={quoteHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Ζητήστε προσφορά <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="tel:6934019617"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-ink-foreground transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> 6934019617
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Συνδέουμε νοικοκυριά και επιχειρήσεις με ελεγμένους τεχνικούς σε όλη την Αττική,
              365 ημέρες τον χρόνο, 24 ώρες το 24ωρο.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> Επιστροφή στην αρχική
            </Link>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">ΕΠΙΚΟΙΝΩΝΙΑ</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> 6934019617</li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> info@24oresmastoremata.gr</li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> Αθήνα, Αττική</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">ΥΠΗΡΕΣΙΕΣ</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><a href="#ypiresies" className="transition hover:text-primary">{landing.footerService}</a></li>
              <li><a href="/prosfores" className="transition hover:text-primary">Αλλες ειδικότητες</a></li>
              <li><a href="/sinergatis" className="transition hover:text-primary">Γίνε συνεργάτης</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} 24oresmastoremata — Όλα τα δικαιώματα κατοχυρωμένα.
        </div>
      </footer>

      <a
        href="tel:6934019617"
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2.5 bg-primary px-4 py-3.5 text-primary-foreground shadow-[0_-4px_20px_rgba(0,0,0,0.12)] transition hover:opacity-95 md:hidden"
      >
        <Phone className="h-5 w-5" strokeWidth={2} />
        <span className="text-sm font-semibold">Καλέστε τώρα — 6934019617</span>
      </a>
      <div className="h-16 md:hidden" aria-hidden="true" />
    </div>
  );
}
