import { createFileRoute } from "@tanstack/react-router";
import heroTools from "@/assets/hero-tools.jpg";
import {
  Zap, Wrench, Wifi, Tv, WashingMachine, Refrigerator, Cpu, Snowflake,
  Hammer, Truck, Cog, Home, Grid3x3, ScrollText, Calculator, Layers,
  Tent, Flame, Phone, Mail, MapPin, Facebook, Twitter, ArrowRight, CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "24texnikoi.gr — Οι πιο έμπειροι τεχνικοί, 24 ώρες" },
      {
        name: "description",
        content:
          "Βρες τον τεχνικό σου σε 2 βήματα. Ηλεκτρολόγοι, υδραυλικοί, ψυκτικοί και δεκάδες ειδικότητες, 365 ημέρες σε όλη την Ελλάδα.",
      },
      { property: "og:title", content: "24texnikoi.gr — Οι πιο έμπειροι τεχνικοί" },
      { property: "og:description", content: "365 ημέρες, 24 ώρες το 24ωρο, δίπλα σας σε όλη την Ελλάδα." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fjalla+One&family=Open+Sans:wght@400;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Zap, label: "Ηλεκτρολόγοι Αθήνα" },
  { icon: Wrench, label: "Υδραυλικοί Αθήνα" },
  { icon: Wifi, label: "Οπτικές Ίνες Αθήνα" },
  { icon: Tv, label: "Επισκευή Τηλεόρασης TV" },
  { icon: WashingMachine, label: "Επισκευή Πλυντηρίου Ρούχων" },
  { icon: Refrigerator, label: "Επισκευή Ψυγείου Αθήνα" },
  { icon: Cpu, label: "Ηλεκτρονικά" },
  { icon: Snowflake, label: "Ψυκτικός — Οικιακές Συσκευές" },
  { icon: Hammer, label: "Μερεμέτια" },
  { icon: Truck, label: "Μετακομίσεις — Μεταφορές" },
  { icon: Cog, label: "Μηχανικός — Μηχανολόγος" },
  { icon: Home, label: "Μονώσεις" },
  { icon: Grid3x3, label: "Πατωματζήδες — Πλακάκια" },
  { icon: ScrollText, label: "Ρολά" },
  { icon: Calculator, label: "Ταμειακές Μηχανές" },
  { icon: Layers, label: "Ταπετσαρίες" },
  { icon: Tent, label: "Τέντες" },
  { icon: Flame, label: "Τζάκια" },
  { icon: Flame, label: "Φυσικό Αέριο" },
];

const testimonials = [
  { name: "Χρύσα Π.", location: "Αθήνα", text: "Γρήγοροι στην εξυπηρέτηση, έμπειροι ο τεχνικός που με επισκέφθηκε. Και όλα σε 3 βήματα online!" },
  { name: "Μανώλης Σ.", location: "Θεσσαλονίκη", text: "Ευτυχώς βρήκα τεχνικό εύκολα και οικονομικά. Πήρα 3 προσφορές και διάλεξα τον καλύτερο." },
  { name: "Αγγελική Χ.", location: "Περιστέρι", text: "Μου χάλασε το πλυντήριο. Οι τεχνικοί στη γειτονιά μου έλεγαν ότι δεν φτιάχνεται. Όμως το έφτιαξε ο τεχνικός σας!" },
  { name: "Αλέξανδρος Κ.", location: "Λάρισα", text: "Η πιο γρήγορη και οικονομική υπηρεσία ever! Εμπιστευθείτε την, οι άνθρωποι εξυπηρετούν άμεσα." },
  { name: "Ευγενία Α.", location: "Χανιά", text: "Είχα ένα δύσκολο πρόβλημα στον καυστήρα και το έλυσε ο τεχνικός σας γρήγορα και με λίγα χρήματα." },
  { name: "Μιχάλης Π.", location: "Υδραυλικός", text: "Έχω αναλάβει αρκετές εργασίες από το σύστημά σας. Εύκολο, γρήγορο και δίκαιο." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3 text-dark-foreground">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-yellow font-display text-sm text-dark">
              24h
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-2xl leading-none tracking-wide text-white">
                <span className="text-brand-red">210</span> <span className="text-white">365</span>{" "}
                <span className="text-primary">24 24</span>
              </span>
              <span className="block font-display text-sm tracking-[0.3em] text-white/90">ΤΕΧΝΙΚΟΙ</span>
            </span>
          </a>
          <nav className="hidden gap-8 text-sm font-semibold uppercase tracking-wider text-white lg:flex">
            <a href="#" className="hover:text-brand-yellow">Αρχή</a>
            <a href="#services" className="hover:text-brand-yellow">Υπηρεσίες</a>
            <a href="#offer" className="hover:text-brand-yellow">Πάρτε προσφορά</a>
            <a href="#join" className="hover:text-brand-yellow">Σύνδεση/Εγγραφή</a>
            <a href="#contact" className="hover:text-brand-yellow">Επικοινωνία</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[92vh] items-center justify-center overflow-hidden"
        style={{ backgroundImage: `url(${heroTools})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-white">
          <h1 className="font-display text-5xl leading-tight sm:text-6xl md:text-7xl">
            Οι πιο έμπειροι τεχνικοί
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">
            365 ημέρες, 24 ώρες το 24ωρο, δίπλα σας σε όλη την Ελλάδα.
          </p>
        </div>
      </section>

      {/* SEARCH */}
      <section id="offer" className="bg-dark py-16 text-dark-foreground">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">Βρες τον τεχνικό σου σε 2 βήματα!</h2>
          <p className="mt-3 text-lg text-white/70">Πάρε προσφορές μέσα σε λίγα λεπτά!</p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-10 grid gap-3 rounded-lg bg-black/30 p-4 sm:grid-cols-[1fr_1fr_auto]"
          >
            <input
              type="text"
              placeholder="Τι εργασία;"
              className="h-12 rounded-md border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              placeholder="Σε ποια περιοχή;"
              className="h-12 rounded-md border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 font-semibold uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
            >
              Έναρξη <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" className="bg-secondary py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="font-display text-3xl sm:text-4xl">
            Γίνε μέλος της κοινότητας τεχνικών 24texnikoi.gr
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Χωρίς συνδρομές. Χωρίς κόπο. Εύκολα, γρήγορα, απλά.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-3 font-semibold uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" /> Θέλω τεχνικό
            </a>
            <span className="text-muted-foreground">ή</span>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-md bg-brand-red px-8 py-3 font-semibold uppercase tracking-wider text-white transition hover:opacity-90"
            >
              <Wrench className="h-4 w-4" /> Είμαι τεχνικός
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl">Οι Υπηρεσίες που καλύπτουμε</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Ανακαλύψτε τις ειδικότητες των τεχνικών μας
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
            {services.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="group flex flex-col items-center px-4 text-center"
              >
                <div className="grid h-20 w-20 place-items-center rounded-full border border-border text-foreground transition group-hover:border-primary group-hover:text-primary">
                  <Icon strokeWidth={1.4} className="h-9 w-9" />
                </div>
                <span className="mt-4 text-sm font-semibold uppercase tracking-wider text-foreground/80 group-hover:text-primary">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* REGISTER CARDS */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl">Εγγραφείτε στο σύστημά μας</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Επιλέξτε το είδος εγγραφής που επιθυμείτε
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Θέλω τεχνικό", body: "Χρειάζομαι προσφορές για μια εργασία που θέλω να αναθέσω.", cta: "Έναρξη", color: "primary" as const },
              { title: "Είμαι τεχνικός", body: "Επιθυμώ να αναλάβω εργασίες που θα μου αναθέσουν.", cta: "Έναρξη", color: "primary" as const },
              { title: "Θέλω διαφήμιση", body: "Επιθυμώ να διαφημιστώ στην ιστοσελίδα 24texnikoi.gr", cta: "Επικοινωνία", color: "dark" as const },
              { title: "Θέλω να ρωτήσω", body: "Έχετε οποιαδήποτε απορία για τις παρεχόμενες υπηρεσίες;", cta: "Επικοινωνία", color: "dark" as const },
            ].map((c) => (
              <div
                key={c.title}
                className="flex flex-col items-center rounded-lg border border-border bg-card p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-xl uppercase tracking-wider text-foreground">
                  {c.title}
                </h3>
                <p className="mt-4 flex-1 text-sm text-muted-foreground">{c.body}</p>
                <a
                  href="#"
                  className={
                    "mt-6 inline-flex items-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold uppercase tracking-wider transition hover:opacity-90 " +
                    (c.color === "primary"
                      ? "bg-primary text-primary-foreground"
                      : "bg-dark text-dark-foreground")
                  }
                >
                  {c.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl">Είπαν για εμάς</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Τι λένε για εμάς πελάτες &amp; τεχνικοί που μας εμπιστεύθηκαν
            </p>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex gap-5">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-lg text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <blockquote className="text-foreground/90">{t.text}</blockquote>
                  <figcaption className="mt-3">
                    <div className="font-display uppercase tracking-wider text-foreground">
                      {t.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{t.location}</div>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="bg-dark text-dark-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <div className="font-display text-3xl tracking-wide text-white">
              <span className="text-brand-red">210</span> <span>365</span>{" "}
              <span className="text-primary">24 24</span>
            </div>
            <div className="mt-1 font-display text-sm tracking-[0.35em] text-white/70">
              24 ΩΡΕΣ · ΤΕΧΝΙΚΟΙ
            </div>
            <p className="mt-6 max-w-xs text-sm text-white/70">
              Οι πιο έμπειροι τεχνικοί, 365 ημέρες, 24 ώρες το 24ωρο, δίπλα σας σε όλη την Ελλάδα.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg uppercase tracking-wider text-white">Επικοινωνία</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" /> 210 365 24 24</li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> info@24texnikoi.gr</li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-primary" /> Αθήνα, Ελλάδα</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg uppercase tracking-wider text-white">Ακολουθήστε μας</h4>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-md bg-white/5 text-white transition hover:bg-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="grid h-10 w-10 place-items-center rounded-md bg-white/5 text-white transition hover:bg-primary">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} 24texnikoi.gr — Όλα τα δικαιώματα κατοχυρωμένα.
        </div>
      </footer>
    </div>
  );
}
