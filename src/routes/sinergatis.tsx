import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, BadgeCheck, Menu, Phone, Wrench, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export const Route = createFileRoute("/sinergatis")({
  head: () => ({
    meta: [
      { title: "Γίνε συνεργάτης — 24oresmastoremata" },
      {
        name: "description",
        content:
          "Γίνετε συνεργάτης του 24oresmastoremata. Λαμβάνετε αιτήματα της ειδικότητας και της περιοχής σας από πελάτες σε όλη την Αττική.",
      },
      { property: "og:title", content: "Γίνε συνεργάτης — 24oresmastoremata" },
      {
        property: "og:description",
        content:
          "Συμπληρώστε τη φόρμα συνεργάτη και λαμβάνετε μόνο αιτήματα της ειδικότητας και της περιοχής σας.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sinergatis,
});

const specialties = [
  "Αλουμινάς",
  "Ρολά",
  "Γκαραζόπορτες",
  "Ηλεκτρολογικά",
  "Ανακαινίσεις",
  "Ξυλουργικά",
  "Συναρμολογήσεις επίπλων",
  "Τζάμας",
  "Υδραυλικά",
  "Ελαιοχρωματισμοί",
  "Θερμοπρόσοψη",
  "Πατωματζήδες - πλακάκια",
  "Φυσικό αέριο",
  "Μονώσεις",
  "Αλουμινοκατασκευές",
  "Άλλο",
];

const perks = [
  "Αιτήματα μόνο της ειδικότητάς σας",
  "Πελάτες της περιοχής σας",
  "Χωρίς εγγραφή ή συνδρομή",
  "Σεβασμός στα προσόντα σας",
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

function Sinergatis() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [specialty, setSpecialty] = useState("");
  const [area, setArea] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState<Date | undefined>();
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "50a922c8-e1d0-4ccc-aef2-f338cfcd629a",
          subject: `Νέα αίτηση συνεργάτη — ${specialty}`,
          specialty,
          area,
          name,
          phone,
          email,
          dob: dob ? format(dob, "dd/MM/yyyy") : "",
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Αποτυχία αποστολής");
      setSubmitted(true);
      setSpecialty("");
      setArea("");
      setName("");
      setPhone("");
      setEmail("");
      setDob(undefined);
      setNotes("");
    } catch {
      setError("Κάτι πήγε στραβά. Δοκιμάστε ξανά ή καλέστε μας στο 6934019617.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <Logo />
          <nav className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-muted-foreground lg:flex">
            <Link to="/" hash="how" className="whitespace-nowrap transition hover:text-foreground">
              Πώς λειτουργεί
            </Link>
            <Link to="/" hash="services" className="whitespace-nowrap transition hover:text-foreground">
              Υπηρεσίες
            </Link>
            <Link to="/" hash="trust" className="whitespace-nowrap transition hover:text-foreground">
              Εγγύηση
            </Link>
            <Link to="/" hash="faq" className="whitespace-nowrap transition hover:text-foreground">
              Ερωτήσεις
            </Link>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:6934019617"
              aria-label="Κλήση στο 6934019617"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-accent text-primary transition hover:bg-primary hover:text-primary-foreground sm:hidden"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="tel:6934019617"
              className="hidden text-base font-semibold text-foreground transition hover:text-primary sm:block"
            >
              6934019617
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition hover:bg-accent sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" /> Αρχική
            </Link>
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
              { hash: "how", label: "Πώς λειτουργεί" },
              { hash: "services", label: "Υπηρεσίες" },
              { hash: "trust", label: "Εγγύηση" },
              { hash: "faq", label: "Ερωτήσεις" },
            ].map((l) => (
              <Link
                key={l.hash}
                to="/"
                hash={l.hash}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border/50 py-3.5 text-base font-medium text-foreground transition last:border-0 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="bg-ink py-16 text-ink-foreground lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">
              ΣΥΝΕΡΓΑΤΕΣ
            </p>
            <h1 className="mt-4 font-display text-3xl leading-[1.1] sm:text-4xl lg:text-5xl">
              Γίνετε συνεργάτης μας
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-foreground/70">
              Συμπληρώστε τα παρακάτω στοιχεία και θα επικοινωνήσουμε μαζί σας. Λαμβάνετε μόνο
              αιτήματα της ειδικότητας και της περιοχής σας, από πελάτες που ξέρουν ήδη τι θέλουν.
            </p>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_0.85fr]">
          <div>
            {submitted ? (
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
                  <BadgeCheck className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-display text-2xl">Η αίτησή σας καταχωρήθηκε</h2>
                <p className="mt-3 text-muted-foreground">
                  Ευχαριστούμε για το ενδιαφέρον σας. Θα επικοινωνήσουμε μαζί σας σύντομα.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Επιστροφή στην αρχική <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="specialty" className="mb-2 block text-sm font-medium">
                      Ειδικότητα
                    </label>
                    <select
                      id="specialty"
                      required
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="" disabled>
                        Επιλέξτε ειδικότητα
                      </option>
                      {specialties.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">Ημερομηνία γέννησης</label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "h-12 w-full justify-start rounded-xl border-border bg-background px-4 text-left font-normal text-foreground hover:bg-accent",
                            !dob && "text-muted-foreground"
                          )}
                        >
                          {dob ? format(dob, "dd/MM/yyyy") : <span>Επιλέξτε ημερομηνία</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={dob}
                          onSelect={setDob}
                          initialFocus
                          captionLayout="dropdown"
                          fromYear={1940}
                          toYear={new Date().getFullYear()}
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium">
                      Ονοματεπώνυμο
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Το πλήρες όνομά σας"
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                      Τηλέφωνο
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="69xxxxxxxx"
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="area" className="mb-2 block text-sm font-medium">
                      Περιοχή δραστηριότητας (Μπορείτε να γράψετε παραπάνω από μία)
                    </label>
                    <input
                      id="area"
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="π.χ. Αθήνα, Πειραιάς"
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="mb-2 block text-sm font-medium">
                      Λίγα λόγια για εσάς
                    </label>
                    <textarea
                      id="notes"
                      rows={6}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Περιγράψτε την εμπειρία σας, τις εργασίες που αναλαμβάνετε και οτιδήποτε άλλο θεωρείτε χρήσιμο..."
                      className="min-h-[160px] w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                {error && (
                  <p className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
                >
                  {sending ? "Αποστολή..." : "Αίτηση συνεργασίας"} <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-4 text-xs text-muted-foreground">
                  Υποβάλλοντας την αίτηση, συμφωνείτε να επικοινωνήσουμε μαζί σας. Δεν κοινοποιούμε
                  τα στοιχεία σας σε τρίτους.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-xl">Γιατί να γίνετε συνεργάτης;</h3>
              <ul className="mt-5 space-y-4">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-xl">Χρειάζεστε βοήθεια;</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Καλέστε μας καθημερινά και θα απαντήσουμε σε κάθε ερώτησή σας για τη συνεργασία.
              </p>
              <a
                href="tel:6934019617"
                className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-primary transition hover:opacity-90"
              >
                <Phone className="h-4 w-4" /> 6934019617
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
