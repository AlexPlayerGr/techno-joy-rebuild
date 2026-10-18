import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Menu, Phone, Wrench, X } from "lucide-react";

const SERVICE_OPTIONS = [
  "Αλουμινάς", "Ρολά", "Γκαραζόπορτες", "Ηλεκτρολογικά", "Ανακαινίσεις",
  "Ξυλουργικά", "Συναρμολογήσεις επίπλων", "Τζάμας", "Υδραυλικά",
  "Ελαιοχρωματισμοί", "Θερμοπρόσοψη", "Πατωματζήδες - πλακάκια",
  "Φυσικό αέριο", "Μονώσεις", "Αλουμινοκατασκευές",
];

const AREA_OPTIONS = [
  "Αθήνα", "Βύρωνας", "Γαλάτσι", "Δάφνη - Υμηττός", "Ζωγράφου", "Ηλιούπολη",
  "Καισαριανή", "Νέα Φιλαδέλφεια", "Νέα Χαλκηδόνα", "Αγία Παρασκευή",
  "Αμαρούσιο", "Μαρούσι", "Βριλήσσια", "Ηράκλειο", "Κηφισιά", "Λυκόβρυση",
  "Πεύκη", "Μεταμόρφωση", "Νέα Ιωνία", "Παπάγου", "Χολαργός", "Πεντέλη",
  "Φιλοθέη", "Ψυχικό", "Χαλάνδρι", "Άγιος Δημήτριος", "Άλιμος", "Γλυφάδα",
  "Ελληνικό", "Αργυρούπολη", "Καλλιθέα", "Μοσχάτο - Ταύρος", "Νέα Σμύρνη",
  "Παλαιό Φάληρο", "Αγία Βαρβάρα", "Άγιοι Ανάργυροι", "Καματερό",
  "Αιγάλεω", "Ίλιον", "Περιστέρι", "Πετρούπολη", "Χαϊδάρι", "Πειραιάς",
  "Κερατσίνι", "Δραπετσώνα", "Κορυδαλλός", "Νίκαια", "Άγιος Ιωάννης Ρέντης",
  "Πέραμα", "Αχαρνές", "Μενίδι", "Βάρη", "Βούλα", "Βουλιαγμένη",
  "Διόνυσος", "Κρωπία", "Κορωπί", "Λαυρεωτική", "Μαραθώνας",
  "Μαρκόπουλο Μεσογαίας", "Παιανία", "Παλλήνη", "Ραφήνα", "Πικέρμι",
  "Σαρωνικός", "Σπάτα", "Αρτέμιδα", "Ωρωπός", "Ασπρόπυργος", "Ελευσίνα",
  "Μάνδρα - Ειδυλλία", "Μέγαρα", "Φυλή", "Άνω Λιόσια", "Ζεφύρι", "Χασιά",
];

const normalize = (v: string) =>
  v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const Route = createFileRoute("/prosfores")({
  head: () => ({
    meta: [
      { title: "Προσφορές — 24oresmastoremata" },
      {
        name: "description",
        content:
          "Ζητήστε δωρεάν προσφορά από ελεγμένους τεχνικούς σε όλη την Αττική. Συγκρίνετε τιμές, διαβάστε κριτικές και επιλέξτε με ασφάλεια.",
      },
      { property: "og:title", content: "Προσφορές — 24oresmastoremata" },
      {
        property: "og:description",
        content:
          "Λάβετε δωρεάν προσφορές από ελεγμένους τεχνικούς σε λίγα λεπτά. Διαφάνεια, εγγύηση και υποστήριξη σε όλη την Αττική.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Prosfores,
});

const perks = [
  "Δωρεάν & χωρίς υποχρέωση",
  "Απαντήσεις σε 23 λεπτά",
  "Εξιδικευμένοι τεχνικοί",
  "Άμεσο κλείσιμο ραντεβού στον χώρο σας",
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

function Prosfores() {
  const navigate = useNavigate({ from: "/prosfores" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState("");
  const [area, setArea] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [serviceSuggestOpen, setServiceSuggestOpen] = useState(false);
  const [areaSuggestOpen, setAreaSuggestOpen] = useState(false);

  const serviceSuggestions = SERVICE_OPTIONS
    .filter((s) => !service.trim() || normalize(s).includes(normalize(service.trim())))
    .slice(0, 6);

  const areaSuggestions = AREA_OPTIONS
    .filter((a) => !area.trim() || normalize(a).includes(normalize(area.trim())))
    .slice(0, 6);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlService = params.get("service") ?? "";
    const urlArea = params.get("area") ?? "";
    if (urlService) setService(urlService);
    if (urlArea) setArea(urlArea);
  }, []);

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
          subject: `Νέο αίτημα προσφοράς — ${service}`,
          service,
          area,
          name,
          phone,
          email,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Αποτυχία αποστολής");
      setSubmitted(true);
      setService("");
      setArea("");
      setName("");
      setPhone("");
      setEmail("");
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
              ΠΡΟΣΦΟΡΕΣ
            </p>
            <h1 className="mt-4 font-display text-3xl leading-[1.1] sm:text-4xl lg:text-5xl">
              Λάβετε συγκρίσιμες προσφορές από ελεγμένους τεχνικούς
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-foreground/70">
              Συμπληρώστε τα παρακάτω στοιχεία και θα σας στείλουμε προσφορές από επαγγελματίες
              της περιοχής σας. Χωρίς κρυφές χρεώσεις, χωρίς υποχρέωση.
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
                <h2 className="mt-5 font-display text-2xl">Το αίτημά σας καταχωρήθηκε</h2>
                <p className="mt-3 text-muted-foreground">
                  Θα επικοινωνήσουμε μαζί σας σύντομα με προσφορές από ελεγμένους τεχνικούς.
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
                    <label htmlFor="service" className="mb-2 block text-sm font-medium">
                      Είδος εργασίας
                    </label>
                    <div
                      className="relative"
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) setServiceSuggestOpen(false);
                      }}
                    >
                      <input
                        id="service"
                        type="text"
                        required
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          setServiceSuggestOpen(true);
                        }}
                        onFocus={() => setServiceSuggestOpen(true)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setServiceSuggestOpen(false);
                          if (e.key === "Enter") {
                            e.preventDefault();
                            setServiceSuggestOpen(false);
                          }
                        }}
                        autoComplete="off"
                        placeholder="π.χ. Υδραυλικά, Ηλεκτρολογικά, Ανακαίνιση"
                        className="h-12 w-full rounded-xl border border-border bg-background pr-10 pl-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      {service && (
                        <button
                          type="button"
                          onClick={() => {
                            setService("");
                            setServiceSuggestOpen(false);
                          }}
                          aria-label="Καθαρισμός πεδίου"
                          className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground/60 transition hover:bg-accent hover:text-foreground"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {serviceSuggestOpen && serviceSuggestions.length > 0 && (
                        <ul className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-auto rounded-xl border border-border bg-card p-1 shadow-xl">
                          {serviceSuggestions.map((s) => (
                            <li key={s}>
                              <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => {
                                  setService(s);
                                  setServiceSuggestOpen(false);
                                }}
                                className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-foreground/85 transition hover:bg-primary/10 hover:text-foreground"
                              >
                                {s}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="area" className="mb-2 block text-sm font-medium">
                      Περιοχή
                    </label>
                    <div
                      className="relative"
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) setAreaSuggestOpen(false);
                      }}
                    >
                      <input
                        id="area"
                        type="text"
                        required
                        value={area}
                        onChange={(e) => {
                          setArea(e.target.value);
                          setAreaSuggestOpen(true);
                        }}
                        onFocus={() => setAreaSuggestOpen(true)}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") setAreaSuggestOpen(false);
                          if (e.key === "Enter") {
                            e.preventDefault();
                            setAreaSuggestOpen(false);
                          }
                        }}
                        autoComplete="off"
                        placeholder="π.χ. Αθήνα, Πειραιάς"
                        className="h-12 w-full rounded-xl border border-border bg-background pr-10 pl-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      {area && (
                        <button
                          type="button"
                          onClick={() => {
                            setArea("");
                            setAreaSuggestOpen(false);
                          }}
                          aria-label="Καθαρισμός περιοχής"
                          className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground/60 transition hover:bg-accent hover:text-foreground"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {areaSuggestOpen && areaSuggestions.length > 0 && (
                        <ul className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-auto rounded-xl border border-border bg-card p-1 shadow-xl">
                          {areaSuggestions.map((a) => (
                            <li key={a}>
                              <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => {
                                  setArea(a);
                                  setAreaSuggestOpen(false);
                                }}
                                className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-foreground/85 transition hover:bg-primary/10 hover:text-foreground"
                              >
                                {a}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        e.currentTarget.setCustomValidity("");
                      }}
                      onInvalid={(e) => {
                        e.currentTarget.setCustomValidity(
                          "Παρακαλώ εισάγετε ένα έγκυρο email (π.χ. onoma@example.gr)."
                        );
                      }}
                      pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
                      placeholder="email@example.com"
                      className="h-12 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="mb-2 block text-sm font-medium">
                      Λεπτομέρειες εργασίας
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      required
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Περιγράψτε όσο πιο αναλυτικά μπορείτε την εργασία που χρειάζεστε..."
                      className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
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
                  {sending ? "Αποστολή..." : "Ζήτησε προσφορά"} <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-4 text-xs text-muted-foreground">
                  Υποβάλλοντας το αίτημα, συμφωνείτε να επικοινωνήσουμε μαζί σας για την καλύτερη
                  δυνατή εξυπηρέτηση. Δεν κοινοποιούμε τα στοιχεία σας σε τρίτους.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-xl">Γιατί να ζητήσετε προσφορά;</h3>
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
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="font-display text-xl">Χρειάζεστε βοήθεια;</h3>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Προτιμάτε να μιλήσετε; Καλέστε μας και θα σας καθοδηγήσουμε στην κατάλληλη επιλογή.
              </p>
              <a
                href="tel:6934019617"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Phone className="h-4 w-4" /> Κλήση τώρα — 6934019617
              </a>
            </div>
          </aside>
        </div>
      </section>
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
