import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  ChefHat,
  Sparkles,
  Check,
  Star,
  ArrowRight,
  Brain,
  Shield,
  Zap,
  PlayCircle,
  BarChart3,
  Users,
  Bell,
  TrendingUp,
  Clock,
  DollarSign,
  Lock,
  Menu,
  X,
  Twitter,
  Linkedin,
  Github,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Landing,
});

const NAV = [
  { label: "Accueil", href: "#top" },
  { label: "Fonctionnalités", href: "#features" },
  { label: "Tarification", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const FEATURES = [
  { icon: Zap, title: "Automatisation", text: "Automatisez vos tâches répétitives et libérez du temps pour ce qui compte vraiment." },
  { icon: Brain, title: "Intelligence artificielle", text: "Des modèles IA de pointe au service de votre productivité quotidienne." },
  { icon: Shield, title: "Sécurité avancée", text: "Chiffrement de bout en bout, conformité RGPD et audits réguliers." },
  { icon: BarChart3, title: "Tableaux analytiques", text: "Visualisez vos données clés en temps réel avec des dashboards modernes." },
  { icon: Users, title: "Collaboration d'équipe", text: "Travaillez ensemble, partagez et progressez — sans friction." },
  { icon: Bell, title: "Notifications temps réel", text: "Restez informé instantanément des événements importants." },
];

const BENEFITS = [
  { icon: Clock, title: "Gain de temps", text: "Jusqu'à 12h économisées par semaine grâce à l'automatisation intelligente." },
  { icon: DollarSign, title: "Réduction des coûts", text: "Diminuez vos dépenses opérationnelles de 35% en moyenne." },
  { icon: TrendingUp, title: "Productivité accrue", text: "Vos équipes livrent 2x plus vite avec moins d'efforts." },
  { icon: Lock, title: "Sécurité renforcée", text: "Une infrastructure de niveau bancaire, certifiée SOC 2." },
];

const TESTIMONIALS = [
  { quote: "Une plateforme premium qui a transformé notre productivité du jour au lendemain.", name: "Camille Rousseau", role: "CEO · Northwave" },
  { quote: "L'IA est bluffante. C'est devenu indispensable pour toute mon équipe.", name: "Thomas Leclerc", role: "CTO · Beacon Labs" },
  { quote: "Le meilleur investissement SaaS de l'année. Interface impeccable.", name: "Sofia Marchetti", role: "COO · Lumen Studio" },
];

const PLANS = [
  {
    name: "Gratuit",
    price: "0€",
    period: "/ mois",
    desc: "Pour découvrir la plateforme.",
    features: ["1 utilisateur", "Fonctionnalités essentielles", "Support communautaire", "1 projet actif"],
    cta: "Commencer",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "29€",
    period: "/ mois",
    desc: "Pour les équipes en croissance.",
    features: ["Jusqu'à 10 utilisateurs", "IA avancée illimitée", "Tableaux analytiques", "Support prioritaire", "Intégrations Stripe & API"],
    cta: "Essai 14 jours",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    period: "",
    desc: "Pour les grandes organisations.",
    features: ["Utilisateurs illimités", "SSO & SAML", "SLA 99,99%", "Account manager dédié", "Sécurité & conformité"],
    cta: "Nous contacter",
    highlighted: false,
  },
];

const FAQS = [
  { q: "Comment fonctionne l'essai gratuit ?", a: "Vous bénéficiez de 14 jours d'accès complet au plan Pro, sans carte bancaire. Vous pouvez annuler à tout moment." },
  { q: "Mes données sont-elles sécurisées ?", a: "Oui. Toutes les données sont chiffrées en transit (TLS 1.3) et au repos (AES-256). Nous sommes conformes RGPD et SOC 2." },
  { q: "Puis-je changer de plan à tout moment ?", a: "Absolument. Vous pouvez passer à un plan supérieur ou inférieur depuis votre tableau de bord, sans interruption." },
  { q: "Proposez-vous des intégrations ?", a: "Oui : Stripe, Slack, Zapier, Google Workspace, et une API REST complète pour vos intégrations sur mesure." },
  { q: "Comment puis-je obtenir de l'aide ?", a: "Notre support est disponible 24/7 par chat sur tous les plans payants. Le plan Enterprise inclut un account manager dédié." },
];

function Landing() {
  const [navOpen, setNavOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      {/* ============ NAVBAR ============ */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-app flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-violet shadow-glow">
              <ChefHat className="h-4 w-4 text-white" />
            </span>
            Chef<span className="text-gradient-violet">IA</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="text-sm text-muted-foreground transition hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="text-sm text-muted-foreground transition hover:text-ink">
              Connexion
            </Link>
            <Link to="/signup">
              <Button size="sm" className="bg-gradient-violet text-white shadow-glow hover:opacity-95">
                Commencer gratuitement
              </Button>
            </Link>
          </div>

          <button
            type="button"
            aria-label={navOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setNavOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border lg:hidden"
          >
            {navOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {navOpen && (
          <div className="border-t border-border/60 bg-background lg:hidden">
            <div className="container-app flex flex-col gap-1 py-4">
              {NAV.map((n) => (
                <a
                  key={n.label}
                  href={n.href}
                  onClick={() => setNavOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-ink"
                >
                  {n.label}
                </a>
              ))}
              <Link to="/login" className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-ink">
                Connexion
              </Link>
              <Link to="/signup" className="mt-2">
                <Button className="w-full bg-gradient-violet text-white">Commencer gratuitement</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="container-app text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Nouveau · IA Culinaire Premium
          </span>

          <h1 className="hero-title mt-6 font-display">
            Votre <span className="text-gradient-violet">chef personnel</span>
            <br className="hidden sm:block" /> propulsé par l'intelligence artificielle.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Recettes personnalisées, plans de repas intelligents et accompagnement de chefs professionnels —
            une plateforme SaaS premium disponible 24h/24, partout dans le monde.
          </p>

          <div className="mx-auto mt-9 flex max-w-md flex-col items-center justify-center gap-3 sm:flex-row sm:max-w-none">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="group h-12 w-full bg-gradient-violet px-7 text-base text-white shadow-glow hover:opacity-95 sm:w-auto">
                Commencer gratuitement
                <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <a href="#dashboard" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="h-12 w-full border-border px-7 text-base hover:bg-muted sm:w-auto">
                <PlayCircle className="mr-1 h-4 w-4" />
                Voir la démonstration
              </Button>
            </a>
          </div>

          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.15em] text-muted-foreground">
            <span className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-primary text-primary" /> 4,9/5 · 2 400+ utilisateurs</span>
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-primary" /> RGPD · SOC 2</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Sans carte bancaire</span>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {[
              { value: "2 400+", label: "Utilisateurs" },
              { value: "120k", label: "Recettes générées" },
              { value: "4,9/5", label: "Note moyenne" },
              { value: "24/7", label: "Disponibilité" },
            ].map((s) => (
              <div key={s.label} className="bg-background px-6 py-8 text-center">
                <div className="font-display text-3xl text-gradient-violet">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="border-t border-border bg-gradient-soft py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— Fonctionnalités</span>
          <h2 className="mt-4 font-display">Tout ce dont vous avez besoin, en un seul endroit</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Une suite complète d'outils pensés pour les professionnels exigeants.
          </p>

          <div className="mx-auto mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-7 text-left shadow-card-premium transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition group-hover:scale-110">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-6">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DASHBOARD PREVIEW ============ */}
      <section id="dashboard" className="py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— Aperçu du produit</span>
          <h2 className="mt-4 font-display">Une expérience pensée pour la performance</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Visualisez vos KPIs, suivez vos activités et restez en contrôle, en temps réel.
          </p>

          <div className="relative mx-auto mt-14 max-w-5xl">
            <div
              className="absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-3xl"
              style={{ background: "radial-gradient(60% 60% at 50% 40%, oklch(0.58 0.22 290 / 0.35), transparent 70%)" }}
            />
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-premium">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">chefia.app / dashboard</span>
                <span className="text-[10px] text-primary">● en ligne</span>
              </div>

              <div className="grid gap-4 p-6 md:grid-cols-3">
                {/* KPIs */}
                {[
                  { label: "Revenus", value: "48 290€", trend: "+12,4%" },
                  { label: "Utilisateurs actifs", value: "2 481", trend: "+8,1%" },
                  { label: "Conversion", value: "5,7%", trend: "+0,9 pt" },
                ].map((k) => (
                  <div key={k.label} className="rounded-xl border border-border bg-background p-4 text-left">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</div>
                    <div className="mt-2 font-display text-2xl text-ink">{k.value}</div>
                    <div className="mt-1 inline-flex items-center gap-1 text-xs text-primary">
                      <TrendingUp className="h-3 w-3" /> {k.trend}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 px-6 pb-6 md:grid-cols-[2fr_1fr]">
                {/* Chart */}
                <div className="rounded-xl border border-border bg-background p-5 text-left">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-medium text-ink">Performance · 7 derniers jours</h4>
                    <span className="text-xs text-muted-foreground">+18%</span>
                  </div>
                  <svg viewBox="0 0 400 140" className="h-32 w-full">
                    <defs>
                      <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="oklch(0.58 0.22 290)" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="oklch(0.58 0.22 290)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,100 L60,80 L120,90 L180,55 L240,65 L300,30 L360,40 L400,20 L400,140 L0,140 Z" fill="url(#g)" />
                    <path d="M0,100 L60,80 L120,90 L180,55 L240,65 L300,30 L360,40 L400,20" fill="none" stroke="oklch(0.58 0.22 290)" strokeWidth="2.5" />
                  </svg>
                </div>

                {/* Activity */}
                <div className="rounded-xl border border-border bg-background p-5 text-left">
                  <h4 className="mb-3 text-sm font-medium text-ink">Activité récente</h4>
                  <ul className="space-y-3 text-xs">
                    {[
                      { who: "Camille", what: "a généré une recette", when: "il y a 2 min" },
                      { who: "Thomas", what: "a complété un cours", when: "il y a 14 min" },
                      { who: "Sofia", what: "a invité 3 membres", when: "il y a 1 h" },
                    ].map((a, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                          {a.who[0]}
                        </span>
                        <div className="flex-1">
                          <div className="text-ink"><strong className="font-medium">{a.who}</strong> {a.what}</div>
                          <div className="text-muted-foreground">{a.when}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section className="border-t border-border bg-gradient-soft py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— Avantages</span>
          <h2 className="mt-4 font-display">Pourquoi les équipes nous choisissent</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Des résultats mesurables, dès les premières semaines.
          </p>

          <div className="mx-auto mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-7 text-center shadow-card-premium transition hover:-translate-y-1 hover:shadow-glow">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-violet text-white shadow-glow">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— Témoignages</span>
          <h2 className="mt-4 font-display">Ils nous font confiance</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Plus de 2 400 professionnels utilisent ChefIA au quotidien.
          </p>

          <div className="mx-auto mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 text-left shadow-card-premium">
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-violet text-sm font-semibold text-white">
                    {t.name[0]}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-ink">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="pricing" className="border-t border-border bg-gradient-soft py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— Tarification</span>
          <h2 className="mt-4 font-display">Des plans simples, transparents</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Commencez gratuitement, évoluez à votre rythme.
          </p>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-2xl border p-8 text-left ${
                  p.highlighted
                    ? "border-primary bg-card shadow-glow lg:scale-105"
                    : "border-border bg-card shadow-card-premium"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-violet px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-glow">
                    Populaire
                  </span>
                )}
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl text-ink">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-ink/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="mt-8">
                  <Button
                    className={`w-full ${
                      p.highlighted
                        ? "bg-gradient-violet text-white shadow-glow hover:opacity-95"
                        : "bg-ink text-white hover:opacity-90"
                    }`}
                  >
                    {p.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="py-24">
        <div className="container-app text-center">
          <span className="section-eyebrow">— FAQ</span>
          <h2 className="mt-4 font-display">Questions fréquentes</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Tout ce qu'il faut savoir avant de commencer.
          </p>

          <div className="mx-auto mt-12 max-w-3xl space-y-3 text-left">
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="overflow-hidden rounded-xl border border-border bg-card shadow-card-premium">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-muted/30"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-ink">{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="container-app py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero px-8 py-16 text-center shadow-premium sm:px-16">
          <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 30% 20%, white, transparent 50%)" }} />
          <div className="relative">
            <h2 className="font-display text-white">Prêt à transformer votre productivité ?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/85">
              Rejoignez les milliers d'équipes qui ont déjà choisi ChefIA. Sans engagement.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/signup">
                <Button size="lg" className="h-12 bg-white px-7 text-base text-ink hover:bg-white/90">
                  Commencer gratuitement
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline" className="h-12 border-white/30 bg-transparent px-7 text-base text-white hover:bg-white/10">
                  Voir les tarifs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer id="contact" className="border-t border-border bg-gradient-soft">
        <div className="container-app py-16">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-violet shadow-glow">
                  <ChefHat className="h-4 w-4 text-white" />
                </span>
                Chef<span className="text-gradient-violet">IA</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                La plateforme SaaS premium qui transforme votre productivité grâce à l'IA.
              </p>
              <div className="mt-5 flex gap-3">
                {[Twitter, Linkedin, Github].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Réseau social"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Produit</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-ink">Fonctionnalités</a></li>
                <li><a href="#pricing" className="hover:text-ink">Tarification</a></li>
                <li><a href="#dashboard" className="hover:text-ink">Dashboard</a></li>
                <li><Link to="/login" className="hover:text-ink">Connexion</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Légal</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-ink">Conditions d'utilisation</a></li>
                <li><a href="#" className="hover:text-ink">Politique de confidentialité</a></li>
                <li><a href="#" className="hover:text-ink">Cookies</a></li>
                <li><a href="#contact" className="hover:text-ink">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <span>© {new Date().getFullYear()} ChefIA. Tous droits réservés.</span>
            <span>Conçu avec soin · Hébergé en Europe</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
