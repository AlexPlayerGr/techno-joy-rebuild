import { createFileRoute, Link } from "@tanstack/react-router";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  RectangleHorizontal, PanelTop, DoorOpen, Plug, Droplets, Ruler, Sofa, Frame,
  Paintbrush, Palette, Thermometer, LayoutGrid, Fuel, Umbrella, Construction,
  Wrench, Phone, Mail, MapPin, ArrowRight, ShieldCheck, BadgeCheck,
  Receipt, Clock, Star, Search, MessageSquareQuote, Sparkles, X, Menu, PenLine,
} from "lucide-react";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "24oresmastoremata — Ελεγμένοι τεχνικοί, διαφανείς τιμές" },
      {
        name: "description",
        content:
          "Περιγράψτε την εργασία και λάβετε προσφορές από ελεγμένους τεχνικούς σε όλη την Αττική. Διαφανείς τιμές, εγγύηση εργασίας, υποστήριξη 24/7.",
      },
      { property: "og:title", content: "24oresmastoremata — Ελεγμένοι τεχνικοί, διαφανείς τιμές" },
      {
        property: "og:description",
        content:
          "Λάβετε προσφορές από ελεγμένους τεχνικούς σε λίγα λεπτά. Διαφάνεια, εγγύηση και υποστήριξη σε όλη την Αττική.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://24oresmastoremata.gr/#business",
          name: "24oresmastoremata",
          url: "https://24oresmastoremata.gr",
          telephone: "+306934019617",
          email: "info@24oresmastoremata.gr",
          description:
            "Πλατφόρμα εύρεσης ελεγμένων τεχνικών σε όλη την Αττική: ηλεκτρολογικά, υδραυλικά, αλουμινοκατασκευές, ανακαινίσεις και άλλες υπηρεσίες.",
          areaServed: { "@type": "AdministrativeArea", name: "Αττική, Ελλάδα" },
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.label },
          })),
        }),
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Sora:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap&subset=greek,latin",
      },
    ],
  }),
  component: Index,
});

const services = [
  { icon: RectangleHorizontal, label: "Αλουμινάς" },
  { icon: PanelTop, label: "Ρολά" },
  { icon: DoorOpen, label: "Γκαραζόπορτες" },
  { icon: Plug, label: "Ηλεκτρολογικά" },
  { icon: Paintbrush, label: "Ανακαινίσεις" },
  { icon: Ruler, label: "Ξυλουργικά" },
  { icon: Sofa, label: "Συναρμολογήσεις επίπλων" },
  { icon: Frame, label: "Τζάμας" },
  { icon: Droplets, label: "Υδραυλικά" },
  { icon: Palette, label: "Ελαιοχρωματισμοί" },
  { icon: Thermometer, label: "Θερμοπρόσοψη" },
  { icon: LayoutGrid, label: "Πατωματζήδες - πλακάκια" },
  { icon: Fuel, label: "Φυσικό αέριο" },
  { icon: Umbrella, label: "Μονώσεις" },
  { icon: Construction, label: "Αλουμινοκατασκευές" },
];

// Υπηρεσίες που έχουν δική τους σελίδα ειδικότητας
const serviceLinks: Record<string, "/aloyminas-athina" | "/rola-athina" | "/garazoportes-athina" | "/ilektrologo-athina" | "/ydravlikos-athina" | "/elaiochromatismoi-athina" | "/thermoprosopsi-athina" | "/patomata-plakakia-athina" | "/monoseis-athina" | "/aloyminokataskeves-athina"> = {
  "Αλουμινάς": "/aloyminas-athina",
  "Ρολά": "/rola-athina",
  "Γκαραζόπορτες": "/garazoportes-athina",
  "Ηλεκτρολογικά": "/ilektrologo-athina",
  "Υδραυλικά": "/ydravlikos-athina",
  "Ελαιοχρωματισμοί": "/elaiochromatismoi-athina",
  "Θερμοπρόσοψη": "/thermoprosopsi-athina",
  "Πατωματζήδες - πλακάκια": "/patomata-plakakia-athina",
  "Μονώσεις": "/monoseis-athina",
  "Αλουμινοκατασκευές": "/aloyminokataskeves-athina",
};

const stats = [
  { value: "23′", label: "μέση απόκριση" },
  { value: "41.000+", label: "ολοκληρωμένες εργασίες" },
  { value: "4,8/5", label: "μέση βαθμολογία" },
  { value: "365", label: "ημέρες κάλυψης" },
];

const steps = [
  {
    icon: MessageSquareQuote,
    title: "Περιγράφετε την εργασία",
     body: "Δύο πεδία, καμία εγγραφή. Πείτε μας τι χρειάζεστε και σε ποια περιοχή.\nΆν προτιμάτε, καλέστε μας.",
  },
  {
    icon: Search,
    title: "Λαμβάνετε προσφορά",
    body: "Ελεγμένοι τεχνικοί της περιοχής σας απαντούν με σαφή τιμή και κλείνετε ραντεβού άμεσα, ακόμη και αυθημερόν.",
  },
  {
    icon: BadgeCheck,
    title: "Επιλέγετε με σιγουριά",
    body: "Συγκρίνετε αξιολογήσεις, κλείνετε ραντεβού και η εργασία καλύπτεται από εγγύηση.",
  },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Ελεγμένοι επαγγελματίες",
    body: "Κάθε τεχνικός περνά έλεγχο στοιχείων, άδειας και προϋπηρεσίας πριν δεχθεί την πρώτη εργασία.",
  },
  {
    icon: Receipt,
    title: "Διαφανείς τιμές",
    body: "Η προσφορά που βλέπετε είναι η τιμή που πληρώνετε. Καμία χρέωση-έκπληξη, νόμιμη απόδειξη πάντα.",
  },
  {
    icon: Sparkles,
    title: "Η εμπιστοσύνη σας, προτεραιότητά μας",
    body: "Κάθε εργασία πραγματοποιείται με συνέπεια, επαγγελματισμό και σεβασμό στον χώρο σας.",
  },
  {
    icon: Clock,
    title: "Άνθρωποι, όχι ρομπότ",
    body: "Η ομάδα υποστήριξης απαντά 24 ώρες το 24ωρο και η ταχύτητα ισχύει και για το ραντεβού στον χώρο σας, όχι μόνο στο μήνυμα.",
  },
];

const testimonials = [
  { name: "Δέσποινα Λ.", location: "Ζωγράφου", text: "Έστειλα το αίτημα το βράδυ και μέσα σε μισή ώρα είχα μια λογική προσφορά. Ο τεχνικός ήρθε στην ώρα του και εξήγησε τα πάντα." },
  { name: "Θανάσης Ρ.", location: "Χαλάνδρι", text: "Αυτό που εκτίμησα ήταν η διαφάνεια: η τιμή που συμφωνήσαμε ήταν ακριβώς αυτή που πλήρωσα." },
  { name: "Ιωάννα Β.", location: "Καλλιθέα", text: "Μου είχαν πει ότι το ρολό δεν φτιάχνεται. Ο τεχνικός που ήρθε το επισκεύασε την ίδια μέρα." },
  { name: "Νεκτάριος Δ.", location: "Νέα Σμύρνη", text: "Καθαρή διαδικασία, χωρίς τηλεφωνήματα ή πιέσεις. Διάλεξα σωστά ποιον εμπιστεύτηκα." },
  { name: "Παρασκευή Τ.", location: "Ίλιον", text: "Πρόβλημα στην γκαραζόπορτα μέσα σε ώρα λειτουργία του συνεργείου. Απάντησαν σε λίγα λεπτά και λύθηκε αυθημερόν." },
  { name: "Στέφανος Ζ.", location: "Υδραυλικός, Μαρούσι", text: "Ως τεχνικός, παίρνω σοβαρά αιτήματα και πληρώνομαι στην ώρα μου. " },
];

const faqs = [
  {
    q: "Μπορώ να ακυρώσω το αίτημά μου;",
    a: "Ναι. Αν αλλάξουν οι ανάγκες σας ή δεν επιθυμείτε πλέον να προχωρήσετε, μπορείτε να ακυρώσετε το αίτημά σας. Σε περίπτωση που έχετε ήδη συμφωνήσει ραντεβού με τεχνικό, είναι καλό να τον ενημερώσετε όσο το δυνατόν νωρίτερα.",
  },
  {
    q: "Μπορώ να ζητήσω τεχνικό για επείγουσα βλάβη;",
    a: "Φυσικά. Μπορείτε να υποβάλετε το αίτημά σας οποιαδήποτε στιγμή, ακόμη και για επείγουσες βλάβες. Στόχος μας είναι να σας βοηθήσουμε να βρείτε τεχνικό όσο το δυνατόν πιο γρήγορα. Για επείγοντα περιστατικά προτείνουμε τηλεφωνική επικοινωνία στο 6934019617.",
  },
  {
    q: "Πόσο γρήγορα μπορεί να έρθει ο τεχνικός για ραντεβού;",
    a: "Εκτός από τη μέση απόκριση κάτω από 23 λεπτά, οι επαγγελματίες του δικτύου μας έχουν άμεση διαθεσιμότητα. Το ραντεβού κλείνεται άμεσα, στην ημέρα και ώρα που σας εξυπηρετεί, ενώ για επείγουσες βλάβες υπάρχει δυνατότητα αυθημερόν εξυπηρέτησης.",
  },
  {
    q: "Πόσο κοστίζει η υπηρεσία;",
    a: "Η αποστολή αιτήματος και η λήψη προσφορών είναι εντελώς δωρεάν. Πληρώνετε μόνο τον τεχνικό που θα επιλέξετε, στην τιμή που έχει συμφωνηθεί εκ των προτέρων. Σε περίπτωση που αποσταλλεί τεχνικός και δεν εκτελεστεί εργασία, ή αποσταλλεί τεχνικός για παροχή τεχνικής γνωμοδότησης υπάρχει κόστος 25€ για το οποιο ενημερώνουμε εκ των προτέρων.",
  },
  {
    q: "Ποιες περιοχές καλύπτετε;",
    a: "Καλύπτουμε όλη την Αττική, με τη μεγαλύτερη πυκνότητα τεχνικών σε Αθήνα, Πειραιά, Περιστέρι, Γλυφάδα και Νέα Σμύρνη.",
  },
  {
    q: "Πρέπει να πληρώσω για να ζητήσω προσφορά;",
    a: "Η υποβολή του αιτήματός σας για να βρείτε τεχνικό και να λάβετε προσφορά δεν απαιτεί πληρωμή. Πριν προχωρήσετε σε οποιαδήποτε εργασία, γνωρίζετε τι προσφέρεται και μπορείτε να αποφασίσετε ελεύθερα. Σε περίπτωση όμως που αποσταλλεί τεχνικός και δεν εκτελεστεί εργασία, ή αποσταλλεί τεχνικός για παροχή τεχνικής γνωμοδότησης υπάρχει κόστος 25€ για το οποιο ενημερώνουμε εκ των προτέρων.",
  },
  {
    q: "Πώς ξέρω πόσο θα μου κοστίσει η εργασία;",
    a: "Το κόστος εξαρτάται από το είδος και την έκταση της εργασίας. Πριν προχωρήσετε, μπορείτε να ενημερωθείτε για την προσφορά και να αποφασίσετε αν σας εξυπηρετεί, χωρίς δυσάρεστες εκπλήξεις.",
  },
  {
    q: "Σε ποιες περιοχές εξυπηρετείτε;",
    a: "Εξυπηρετούμε πελάτες σε πολλές περιοχές της Αττικής. Κατά την υποβολή του αιτήματός σας δηλώνετε την περιοχή σας, ώστε να αναζητήσουμε διαθέσιμο τεχνικό που μπορεί να σας εξυπηρετήσει.",
  },
  {
    q: "Σε πόση ώρα θα λάβω απάντηση;",
    a: "Η μέση απόκριση είναι κάτω από 23 λεπτά. Για επείγοντα περιστατικά προτείνουμε τηλεφωνική επικοινωνία στο 6934019617.",
  },
  {
    q: "Τι γίνεται αν η εργασία κοστίσει περισσότερο από όσο υπολογίζαμε;",
    a: "Αν κατά τη διάρκεια της εργασίας προκύψει κάτι που αλλάζει το αρχικό κόστος, ο τεχνικός θα πρέπει να σας ενημερώσει πριν πραγματοποιήσει οποιαδήποια επιπλέον εργασία. Έτσι γνωρίζετε τι προκύπτει και μπορείτε να αποφασίσετε πώς θέλετε να προχωρήσετε.",
  },
  {
    q: "Υπάρχουν επιπλέον χρεώσεις που πρέπει να γνωρίζω;",
    a: "Οποιαδήποτε επιπλέον χρέωση σχετίζεται με την εργασία θα πρέπει να σας γνωστοποιείται πριν προχωρήσετε. Στόχος μας είναι η διαδικασία να είναι όσο γίνεται πιο ξεκάθαρη και διαφανής. Σε περίπτωση που αποσταλλεί τεχνικός και δεν εκτελεστεί εργασία, ή αποσταλλεί τεχνικός για παροχή τεχνικής γνωμοδότησης υπάρχει κόστος 25€ για το οποιο ενημερώνουμε εκ των προτέρων.",
  },
];

function Logo({
  tone = "light",
  menuOpen,
  onMenuToggle,
}: {
  tone?: "light" | "dark";
  menuOpen?: boolean;
  onMenuToggle?: () => void;
}) {
  const text = tone === "light" ? "text-ink" : "text-ink-foreground";
  return (
    <div className={`flex flex-1 items-center gap-2.5 lg:flex-initial ${text}`}>
      <button
        type="button"
        onClick={onMenuToggle}
        aria-label={menuOpen ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
        aria-expanded={menuOpen}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground transition hover:opacity-90 lg:hidden"
      >
        {menuOpen ? (
          <X className="h-4.5 w-4.5" strokeWidth={2.2} />
        ) : (
          <Menu className="h-4.5 w-4.5" strokeWidth={2.2} />
        )}
      </button>
      <a
        href="#top"
        className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground lg:grid"
      >
        <Wrench className="h-4.5 w-4.5" strokeWidth={2.2} />
      </a>
      <a
        href="#top"
        className="mx-auto font-display text-lg font-semibold tracking-tight sm:text-xl lg:mx-0 lg:text-2xl"
      >
        24<span className="text-primary">oresmastoremata</span>
      </a>
    </div>
  );
}

function ServiceCloud({ onSelect }: { onSelect: (label: string) => void }) {
  const featured = [
    services[0], services[1], services[2], services[3], services[4], services[5],
    services[6], services[7], services[8], services[9], services[10], services[11],
    services[12], services[13], services[14],
  ];
  return (
    <div className="relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface p-6 pb-24 sm:p-8 sm:pb-28">
      <div className="mb-4 sm:mb-5">
        <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΥΠΗΡΕΣΙΕΣ</p>
        <p className="mt-1 text-sm text-ink-foreground/60">Διάφορες ειδικότητες, ένα σημείο αναφοράς.</p>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3">
        {featured.map((s, i) => {
          const Icon = s.icon;
          const delay = `${i * 40}ms`;
          const servicePage = serviceLinks[s.label];
          return (
            <div
              key={s.label}
              className="animate-fade-in-up group relative min-h-[74px] rounded-xl border border-white/10 bg-white/5 text-center transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/10 sm:min-h-[84px]"
              style={{ animationDelay: delay, opacity: 0 }}
            >
              <button
                type="button"
                onClick={() => onSelect(s.label)}
                className={`flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl p-2.5 focus:bg-primary/10 focus:outline-none sm:p-3.5 ${servicePage ? "pb-6 sm:pb-7" : ""}`}
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} />
                <span className="break-words text-[10px] font-medium leading-[1.15] text-ink-foreground/80 sm:text-[11px]">{s.label}</span>
              </button>
              {servicePage && (
                <Link
                  to={servicePage}
                  className="absolute inset-x-1 bottom-1.5 z-10 text-[9px] font-semibold text-primary transition hover:text-primary/80 sm:bottom-2 sm:text-[10px]"
                >
                  Δείτε περισσότερα →
                </Link>
              )}
            </div>
          );
        })}
      </div>
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
    </div>
  );
}

const normalize = (v: string) =>
  v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const areas = [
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

function Index() {
  const [service, setService] = useState<string>("");
  const [area, setArea] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [areaSuggestOpen, setAreaSuggestOpen] = useState(false);
  const serviceRef = useRef<HTMLTextAreaElement>(null);
  const [formError, setFormError] = useState("");
  

  const handleRequestSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const s = service.trim();
    if (!s) {
      setFormError("Συμπληρώστε τι είδους εργασία χρειάζεστε για να συνεχίσουμε.");
      serviceRef.current?.focus();
      return;
    }
    setFormError("");
    const params = new URLSearchParams();
    params.set("service", s);
    if (area.trim()) params.set("area", area.trim());
    window.location.href = `/prosfores?${params.toString()}`;
  };

  const suggestions = services
    .filter((s) => !service.trim() || normalize(s.label).includes(normalize(service.trim())))
    .slice(0, 6);

  const areaSuggestions = areas
    .filter((a) => !area.trim() || normalize(a).includes(normalize(area.trim())))
    .slice(0, 6);


  const resizeService = () => {
    const el = serviceRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    resizeService();
  }, [service]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlService = params.get("service") ?? "";
    if (urlService) setService(urlService);
  }, []);

  const selectService = (label: string) => {
    setService(label);
    setSuggestOpen(false);
    const params = new URLSearchParams(window.location.search);
    params.set("service", label);
    window.history.replaceState({}, "", `${window.location.pathname}?${params}`);
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
  };


  const clearService = () => {
    setService("");
    const params = new URLSearchParams(window.location.search);
    params.delete("service");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`
    );
  };

  const selectOther = () => {
    clearService();
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => serviceRef.current?.focus(), 600);
  };

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <Logo menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((o) => !o)} />
          <nav className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-muted-foreground lg:flex">
            <a href="#how" className="whitespace-nowrap transition hover:text-foreground">Πώς λειτουργεί</a>
            <a href="#services" className="whitespace-nowrap transition hover:text-foreground">Υπηρεσίες</a>
            <a href="#trust" className="whitespace-nowrap transition hover:text-foreground">Εγγύηση</a>
            <a href="#faq" className="whitespace-nowrap transition hover:text-foreground">Ερωτήσεις</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="tel:6934019617" className="hidden text-base font-semibold text-foreground transition hover:text-primary sm:block">
              6934019617
            </a>
            <Link
              to="/prosfores"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              Ζήτησε τεχνικό
            </Link>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border/70 bg-background px-6 py-3 lg:hidden">
            {[
              { href: "#how", label: "Πώς λειτουργεί" },
              { href: "#services", label: "Υπηρεσίες" },
              { href: "#trust", label: "Εγγύηση" },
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
      <section id="request" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-foreground/80">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Ελεγμένοι τεχνικοί σε όλη την Αττική • Άμεση διαθεσιμότητα ραντεβού
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Ο σωστός τεχνικός,
              <br />
              χωρίς ρίσκο και χωρίς εκπλήξεις.
            </h1>
            <p className="mt-6 hidden max-w-xl text-lg leading-relaxed text-ink-foreground/70 lg:block">
               Περιγράψτε την εργασία σας ή καλεσετέ μας και λάβετε συγκρίσιμες προσφορές από επαγγελματίες
              που έχουμε ελέγξει έναν προς έναν. Κλείστε ραντεβού άμεσα, χωρίς πολυήμερες αναμονές.
            </p>

            <form
              className="mt-9 grid gap-2 rounded-2xl border border-white/10 bg-surface p-2 sm:grid-cols-[2fr_1fr_auto]"
              onSubmit={handleRequestSubmit}
              noValidate
            >
              <div
                className="relative"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setSuggestOpen(false);
                }}
              >
                <textarea
                  ref={serviceRef}
                  rows={1}
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    setSuggestOpen(true);
                  }}
                  onFocus={() => setSuggestOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSuggestOpen(false);
                    if (e.key === "Enter") {
                      e.preventDefault();
                      setSuggestOpen(false);
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                  aria-label="Είδος εργασίας"
                  autoComplete="off"
                  placeholder="Τι είδους εργασίας χρειάζεστε;"
                  className="min-h-12 w-full resize-none overflow-hidden rounded-xl border border-white/10 bg-white/5 py-3 pl-3 pr-9 text-sm text-ink-foreground placeholder:text-ink-foreground/45 focus:border-primary focus:outline-none"
                />
                {service && (
                  <button
                    type="button"
                    onClick={() => {
                      clearService();
                      setSuggestOpen(false);
                      serviceRef.current?.focus();
                    }}
                    aria-label="Καθαρισμός πεδίου"
                    className="absolute right-2 top-3 rounded p-1 text-ink-foreground/50 transition hover:bg-white/10 hover:text-ink-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                {suggestOpen && suggestions.length > 0 && (
                  <ul className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-auto rounded-xl border border-white/10 bg-surface p-1 shadow-xl">
                    {suggestions.map((s) => {
                      const Icon = s.icon;
                      return (
                        <li key={s.label}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setService(s.label);
                              setSuggestOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-ink-foreground/85 transition hover:bg-primary/10 hover:text-ink-foreground"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.8} />
                            {s.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div
                className="relative"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setAreaSuggestOpen(false);
                }}
              >
                <input
                  type="text"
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
                  aria-label="Περιοχή"
                  autoComplete="off"
                  placeholder="Περιοχή;"
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-2 pr-8 text-sm text-ink-foreground placeholder:text-ink-foreground/45 focus:border-primary focus:outline-none"
                />
                {area && (
                  <button
                    type="button"
                    onClick={() => {
                      setArea("");
                      setAreaSuggestOpen(false);
                    }}
                    aria-label="Καθαρισμός περιοχής"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-foreground/50 transition hover:bg-white/10 hover:text-ink-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                {areaSuggestOpen && areaSuggestions.length > 0 && (
                  <ul className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-auto rounded-xl border border-white/10 bg-surface p-1 shadow-xl">
                    {areaSuggestions.map((a) => (
                      <li key={a}>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setArea(a);
                            setAreaSuggestOpen(false);
                          }}
                          className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-ink-foreground/85 transition hover:bg-primary/10 hover:text-ink-foreground"
                        >
                          {a}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Προσφορές <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
            {formError && (
              <p className="mt-2 text-sm text-destructive" role="alert">
                {formError}
              </p>
            )}
            <p className="mt-3 text-sm text-ink-foreground/60">
              Προτιμάτε να μιλήσετε;     
              <a href="tel:6934019617" className="font-medium text-ink-foreground transition hover:text-primary">
                  Καλέστε μας στο 6934019617
              </a>
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-ink-foreground/65">
              {["Δωρεάν προσφορές", "Άμεση διαθεσιμότητα ραντεβού", "Υποστήριξη 24/7"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden lg:block">
            <ServiceCloud onSelect={selectService} />
            <div className="absolute -bottom-12 left-6 right-6 rounded-2xl border border-white/10 bg-surface/95 p-5 backdrop-blur sm:right-auto sm:w-72">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-foreground/80">
                 «Έλαβα προσφορά μέσα σε 20 λεπτά χωρίς καμία κρυφή χρέωση.»
              </p>
              <p className="mt-2 text-xs text-ink-foreground/55">Δέσποινα Λ. — Ζωγράφου</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-6 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl text-foreground sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΠΩΣ ΛΕΙΤΟΥΡΓΕΙ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Τρία βήματα, καμία αβεβαιότητα</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                    <s.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-4xl text-border">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-y border-border bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΙΔΙΚΟΤΗΤΕΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Οι υπηρεσίες που καλύπτουμε</h2>
            <p className="mt-4 text-muted-foreground">
              Από μια απλή επισκευή μέχρι μια πλήρη εγκατάσταση — βρίσκουμε τον κατάλληλο
              επαγγελματία για κάθε εργασία.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {services.map(({ icon: Icon, label }) => (
              <div key={label} className="relative">
                <button
                  type="button"
                  onClick={() => selectService(label)}
                  className={`group flex w-full items-center gap-2.5 rounded-xl border bg-card px-3 py-3 text-left transition hover:border-primary/40 hover:shadow-md sm:gap-4 sm:px-5 sm:py-4 ${
                    serviceLinks[label] ? "pb-7 sm:pb-8" : ""
                  } ${
                    service === label
                      ? "border-primary/60 ring-1 ring-primary/30"
                      : "border-border"
                  }`}
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition sm:h-10 sm:w-10 ${
                    service === label
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  }`}>
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0 flex-1 break-words text-xs font-medium leading-snug text-foreground sm:text-sm">{label}</span>
                </button>
                {serviceLinks[label] && (
                  <Link
                    to={serviceLinks[label]}
                    className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center rounded-b-xl bg-primary/[0.06] py-1 text-[10px] font-medium text-primary transition hover:bg-primary/15 sm:text-[11px]"
                  >
                    Δείτε περισσότερα →
                  </Link>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={selectOther}
              className={`group flex items-center gap-2.5 rounded-xl border bg-card px-3 py-3 text-left transition hover:border-primary/40 hover:shadow-md sm:gap-4 sm:px-5 sm:py-4 ${
                service && !services.some((s) => s.label === service)
                  ? "border-primary/60 ring-1 ring-primary/30"
                  : "border-border"
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition sm:h-10 sm:w-10 ${
                service && !services.some((s) => s.label === service)
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground"
              }`}>
                <PenLine className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1 break-words text-xs font-medium leading-snug text-foreground sm:text-sm">Άλλο</span>
            </button>
          </div>
        </div>
      </section>

      {/* TRUST / GUARANTEE */}
      <section id="trust" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΓΓΥΗΣΗ ΠΟΙΟΤΗΤΑΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Η εμπιστοσύνη δεν υπόσχεται. Αποδεικνύεται.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Δεν είμαστε ένας κατάλογος τηλεφώνων. Ελέγχουμε κάθε τεχνικό, καταγράφουμε κάθε
              συμφωνία και στεκόμαστε δίπλα σας μέχρι η εργασία να ολοκληρωθεί σωστά.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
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

      {/* TESTIMONIALS */}
      <section className="border-y border-border bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΙΠΑΝ ΓΙΑ ΕΜΑΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Πελάτες και τεχνικοί</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-display text-sm text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.location}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FOR TECHNICIANS */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl">Είστε τεχνικός;</h2>
            <p className="mt-4 leading-relaxed text-ink-foreground/70">
              Γίνετε μέλος μια εταιρεία που σέβεται τα προσόντα σας . Λαμβάνετε μόνο αιτήματα της ειδικότητας
              και της περιοχής σας, με πελάτες που ξέρουν ήδη τι θέλουν.
            </p>
          </div>
          <Link
            to="/sinergatis"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Γίνε συνεργάτης <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-title text-base font-bold uppercase tracking-[0.18em] text-primary">ΕΡΩΤΗΣΕΙΣ</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Συχνές ερωτήσεις</h2>
            <p className="mt-4 text-muted-foreground">
              Δεν βρίσκετε αυτό που ψάχνετε; Καλέστε μας στο 6934019617.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f) => (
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

      {/* FOOTER */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Συνδέουμε νοικοκυριά και επιχειρήσεις με ελεγμένους τεχνικούς σε όλη την Αττική,
              365 ημέρες τον χρόνο, 24 ώρες το 24ωρο.
            </p>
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
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">ΔΗΜΟΦΙΛΗ</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {[
                { to: "/ilektrologo-athina", label: "Ηλεκτρολόγοι Αθήνα" },
                { to: "/ydravlikos-athina", label: "Υδραυλικοί Αθήνα" },
                { to: "/aloyminas-athina", label: "Αλουμινάς Αθήνα" },
                { to: "/rola-athina", label: "Ρολά Αθήνα" },
                { to: "/garazoportes-athina", label: "Γκαραζόπορτες Αθήνα" },
                { to: "/elaiochromatismoi-athina", label: "Ελαιοχρωματισμοί Αθήνα" },
                { to: "/thermoprosopsi-athina", label: "Θερμοπρόσοψη Αθήνα" },
                { to: "/patomata-plakakia-athina", label: "Πατώματα & πλακάκια Αθήνα" },
                { to: "/monoseis-athina", label: "Μονώσεις Αθήνα" },
                { to: "/aloyminokataskeves-athina", label: "Αλουμινοκατασκευές Αθήνα" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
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
