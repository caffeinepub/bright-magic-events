import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ─── Scroll-into-view helper ────────────────────────────────────────────────
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ─── Animated Section Wrapper ────────────────────────────────────────────────
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Title Component ─────────────────────────────────────────────────
function SectionTitle({
  label,
  title,
  subtitle,
  light = false,
}: {
  label: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 mb-4"
      >
        <Sparkles className="w-4 h-4 text-accent" />
        <span
          className={`font-ui text-sm font-semibold tracking-widest uppercase ${
            light ? "text-accent" : "text-accent-foreground/80"
          }`}
          style={{ color: "oklch(0.78 0.18 78)" }}
        >
          {label}
        </span>
        <Sparkles className="w-4 h-4 text-accent" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-display text-4xl md:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`max-w-2xl mx-auto font-body text-lg ${
            light ? "text-white/75" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="decorative-divider mt-6"
      >
        <span className="text-xl" style={{ color: "oklch(0.78 0.18 78)" }}>
          ✦
        </span>
      </motion.div>
    </div>
  );
}

// ─── Navigation ──────────────────────────────────────────────────────────────
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Gallery", id: "gallery" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass-nav shadow-luxury py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-2"
            >
              <img
                src="/assets/generated/bright-magic-events-logo-transparent.dim_400x150.png"
                alt="Bright Magic Events"
                className="h-14 w-auto max-w-[180px] sm:max-w-[220px] object-contain"
              />
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`font-ui text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isScrolled ? "text-foreground" : "text-white/90"
                  }`}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.78 0.18 78)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = isScrolled
                      ? ""
                      : "rgba(255,255,255,0.9)";
                  }}
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="font-ui font-semibold px-6 py-2 rounded-full gold-shimmer text-foreground border-0 shadow-gold hover:shadow-gold-lg transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85), oklch(0.78 0.18 78))",
                  backgroundSize: "200% auto",
                  animation: "shimmer 3s linear infinite",
                  color: "oklch(0.18 0.04 280)",
                }}
              >
                Book Now
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-foreground hover:bg-secondary"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 glass-nav flex flex-col"
          >
            <div className="flex justify-end p-4 pt-20">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-foreground"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-8 p-8">
              {navLinks.map((link, i) => (
                <motion.button
                  type="button"
                  key={link.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => {
                    scrollToSection(link.id);
                    setMobileOpen(false);
                  }}
                  className="font-display text-2xl font-semibold text-foreground transition-colors"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.78 0.18 78)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "";
                  }}
                >
                  {link.label}
                </motion.button>
              ))}
              <Button
                onClick={() => {
                  scrollToSection("contact");
                  setMobileOpen(false);
                }}
                className="font-ui font-semibold px-8 py-3 rounded-full text-foreground border-0 shadow-gold mt-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85), oklch(0.78 0.18 78))",
                  color: "oklch(0.18 0.04 280)",
                }}
              >
                Book Now
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-wedding.dim_1400x700.jpg')",
        }}
      />

      {/* Layered overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Decorative geometric overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, oklch(0.78 0.18 78 / 0.6) 0%, transparent 40%), 
                           radial-gradient(circle at 70% 30%, oklch(0.55 0.16 295 / 0.4) 0%, transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div
            className="h-px w-16 opacity-70"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.78 0.18 78))",
            }}
          />
          <span
            className="font-ui text-sm tracking-widest uppercase font-semibold"
            style={{ color: "oklch(0.92 0.14 85)" }}
          >
            ✦ Welcome to ✦
          </span>
          <div
            className="h-px w-16 opacity-70"
            style={{
              background:
                "linear-gradient(to left, transparent, oklch(0.78 0.18 78))",
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight"
        >
          Bright <span className="gold-text">Magic</span>
          <br />
          Events
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-xl md:text-2xl font-medium text-white/90 mb-4 italic"
        >
          "Creating Magical Moments That Last Forever"
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="font-body text-base md:text-lg text-white/70 mb-12 max-w-2xl mx-auto"
        >
          From grand weddings to intimate celebrations — we make every event
          unforgettable
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => scrollToSection("services")}
            size="lg"
            className="font-ui font-semibold px-8 py-4 rounded-full text-base border-2 border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 transition-all duration-300 group"
          >
            Explore Our Services
            <ChevronDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </Button>
          <Button
            onClick={() => scrollToSection("contact")}
            size="lg"
            className="font-ui font-semibold px-8 py-4 rounded-full text-base border-0 shadow-gold-lg hover:shadow-gold transition-all duration-300 group"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85), oklch(0.78 0.18 78))",
              backgroundSize: "200% auto",
              animation: "shimmer 3s linear infinite",
              color: "oklch(0.18 0.04 280)",
            }}
          >
            Book Your Event
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 float-animation"
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
const services = [
  {
    name: "Haldi Ceremony",
    image: "/assets/generated/service-haldi.dim_600x400.jpg",
    description:
      "Traditional & vibrant haldi celebrations filled with color, laughter, and joy",
    icon: "🌻",
    color: "oklch(0.88 0.16 85)",
  },
  {
    name: "Wedding Ceremony",
    image: "/assets/generated/service-wedding.dim_600x400.jpg",
    description:
      "Grand weddings designed with love, elegance, and timeless beauty",
    icon: "💍",
    color: "oklch(0.85 0.08 295)",
  },
  {
    name: "Birthday Parties",
    image: "/assets/generated/service-birthday.dim_600x400.jpg",
    description:
      "Unforgettable birthday celebrations for all ages, big or small",
    icon: "🎂",
    color: "oklch(0.88 0.12 15)",
  },
  {
    name: "Corporate Events",
    image: "/assets/generated/service-corporate.dim_600x400.jpg",
    description:
      "Professional corporate events, conferences, and team celebrations",
    icon: "🏆",
    color: "oklch(0.88 0.08 220)",
  },
  {
    name: "Baby Showers",
    image: "/assets/generated/service-babyshower.dim_600x400.jpg",
    description: "Sweet and charming baby shower parties to welcome new life",
    icon: "🍼",
    color: "oklch(0.88 0.1 340)",
  },
  {
    name: "Anniversaries",
    image: "/assets/generated/service-anniversary.dim_600x400.jpg",
    description: "Romantic anniversary celebrations to honor your love story",
    icon: "❤️",
    color: "oklch(0.88 0.14 25)",
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 section-pattern mandala-bg"
      style={{ background: "oklch(0.975 0.012 80)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="What We Offer"
          title="Our Services"
          subtitle="We bring your vision to life with meticulous planning, creative design, and flawless execution for every type of celebration."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <AnimatedSection key={service.name} delay={i * 0.08}>
              <div className="group card-hover rounded-2xl overflow-hidden bg-card border border-border shadow-xs cursor-pointer">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div
                    className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg"
                    style={{ background: service.color }}
                  >
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="font-display text-xl font-bold text-foreground mb-2 transition-colors"
                    style={{ color: "oklch(0.18 0.04 280)" }}
                  >
                    {service.name}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 font-ui text-sm font-semibold transition-all duration-200 group/btn"
                    style={{ color: "oklch(0.62 0.18 65)" }}
                    onClick={() => scrollToSection("contact")}
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection() {
  const stats = [
    { value: "500+", label: "Events Planned", icon: Calendar },
    { value: "1000+", label: "Happy Clients", icon: Users },
    { value: "10+", label: "Years Experience", icon: Award },
  ];

  return (
    <section
      id="about"
      className="py-24 purple-section relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.78 0.18 78)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.55 0.16 295)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-5">
              <Sparkles
                className="w-4 h-4"
                style={{ color: "oklch(0.78 0.18 78)" }}
              />
              <span
                className="font-ui text-sm font-semibold tracking-widest uppercase"
                style={{ color: "oklch(0.78 0.18 78)" }}
              >
                Our Story
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              About <span className="gold-text">Bright Magic</span>
              <br />
              Events
            </h2>

            <p className="font-body text-lg text-white/80 leading-relaxed mb-8">
              At Bright Magic Events, we believe every celebration deserves to
              be extraordinary. With years of experience and a passionate team
              of event planners, decorators, and coordinators, we transform your
              vision into reality. From intimate gatherings to grand
              celebrations, we handle every detail so you can focus on creating
              memories.
            </p>

            <p className="font-body text-base text-white/65 leading-relaxed mb-10">
              Our commitment goes beyond logistics — we pour heart and soul into
              every event, ensuring that each moment is crafted to perfection.
              Whether it's the vibrant colors of a haldi ceremony or the
              grandeur of a royal wedding, we bring magic to every milestone.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{ background: "oklch(0.78 0.18 78 / 0.2)" }}
                  >
                    <stat.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.78 0.18 78)" }}
                    />
                  </div>
                  <div
                    className="font-display text-3xl font-bold mb-1"
                    style={{ color: "oklch(0.92 0.14 85)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-ui text-xs text-white/60 tracking-wide uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="font-ui font-semibold px-8 py-4 rounded-full border-0 shadow-gold-lg hover:scale-105 transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85), oklch(0.78 0.18 78))",
                backgroundSize: "200% auto",
                animation: "shimmer 3s linear infinite",
                color: "oklch(0.18 0.04 280)",
              }}
            >
              Contact Us Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </AnimatedSection>

          {/* Right: Image collage */}
          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div
                className="rounded-3xl overflow-hidden shadow-luxury border-4"
                style={{ borderColor: "oklch(0.78 0.18 78 / 0.3)" }}
              >
                <img
                  src="/assets/generated/about-team.dim_600x500.jpg"
                  alt="Our team and events"
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-6 rounded-2xl p-5 shadow-luxury border"
                style={{
                  background: "oklch(0.99 0.008 75)",
                  borderColor: "oklch(0.78 0.18 78 / 0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                    style={{ background: "oklch(0.92 0.14 85 / 0.2)" }}
                  >
                    ✨
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-foreground">
                      #1 Choice
                    </div>
                    <div className="font-ui text-xs text-muted-foreground">
                      in Mumbai
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Top badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute -top-6 -right-6 rounded-2xl p-4 shadow-luxury border"
                style={{
                  background: "oklch(0.32 0.14 295)",
                  borderColor: "oklch(0.78 0.18 78 / 0.3)",
                }}
              >
                <div className="text-center">
                  <div
                    className="font-display text-2xl font-bold"
                    style={{ color: "oklch(0.92 0.14 85)" }}
                  >
                    ⭐ 4.9
                  </div>
                  <div className="font-ui text-xs text-white/70">
                    Client Rating
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Gallery Section ──────────────────────────────────────────────────────────
const galleryImages = [
  {
    src: "/assets/generated/service-wedding.dim_600x400.jpg",
    alt: "Wedding ceremony",
    label: "Wedding",
  },
  {
    src: "/assets/generated/service-haldi.dim_600x400.jpg",
    alt: "Haldi ceremony",
    label: "Haldi",
  },
  {
    src: "/assets/generated/service-birthday.dim_600x400.jpg",
    alt: "Birthday party",
    label: "Birthday",
  },
  {
    src: "/assets/generated/service-corporate.dim_600x400.jpg",
    alt: "Corporate event",
    label: "Corporate",
  },
  {
    src: "/assets/generated/service-babyshower.dim_600x400.jpg",
    alt: "Baby shower",
    label: "Baby Shower",
  },
  {
    src: "/assets/generated/service-anniversary.dim_600x400.jpg",
    alt: "Anniversary celebration",
    label: "Anniversary",
  },
  {
    src: "/assets/generated/hero-wedding.dim_1400x700.jpg",
    alt: "Grand wedding",
    label: "Wedding",
  },
  {
    src: "/assets/generated/about-team.dim_600x500.jpg",
    alt: "Our events portfolio",
    label: "Events",
  },
];

function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-24"
      style={{ background: "oklch(0.97 0.015 80)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Portfolio"
          title="Our Work"
          subtitle="A glimpse into the magical moments we've crafted for our beloved clients"
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <AnimatedSection
              key={img.alt}
              delay={i * 0.05}
              className={i === 0 || i === 6 ? "col-span-2 row-span-2" : ""}
            >
              <div className="group relative overflow-hidden rounded-2xl shadow-xs card-hover h-full">
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                    i === 0 || i === 6 ? "h-72 md:h-96" : "h-48 md:h-56"
                  }`}
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span
                    className="font-ui text-sm font-semibold text-white px-3 py-1 rounded-full"
                    style={{ background: "oklch(0.78 0.18 78 / 0.8)" }}
                  >
                    {img.label}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ─────────────────────────────────────────────────────
const testimonials = [
  {
    quote:
      "Bright Magic Events made our wedding absolutely perfect! Every detail was handled with so much care. We couldn't have asked for a better experience.",
    name: "Priya & Rahul",
    eventType: "Wedding",
    avatar: "PR",
  },
  {
    quote:
      "Our daughter's birthday party was a dream come true! The decorations were stunning and the kids had a blast. Highly recommend!",
    name: "Sunita Sharma",
    eventType: "Birthday Party",
    avatar: "SS",
  },
  {
    quote:
      "The haldi ceremony they organized was so vibrant and fun! They understood exactly what we wanted. Amazing team!",
    name: "Anika Verma",
    eventType: "Haldi Ceremony",
    avatar: "AV",
  },
  {
    quote:
      "Professional, creative, and absolutely brilliant! Our corporate event was a huge success thanks to Bright Magic Events.",
    name: "Raj Kumar",
    eventType: "Corporate Event",
    avatar: "RK",
  },
];

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 purple-section relative overflow-hidden"
    >
      {/* Decorative gold circles */}
      <div
        className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-10 blur-2xl"
        style={{ background: "oklch(0.78 0.18 78)" }}
      />
      <div
        className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.78 0.18 78)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          label="Client Stories"
          title="What Our Clients Say"
          subtitle="Real stories from real people whose special moments we helped make unforgettable"
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <div
                className="relative p-8 rounded-2xl border h-full"
                style={{
                  background: "oklch(0.99 0.008 75 / 0.08)",
                  borderColor: "oklch(0.78 0.18 78 / 0.25)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Quote icon */}
                <Quote
                  className="absolute top-6 right-6 w-10 h-10 opacity-20"
                  style={{ color: "oklch(0.78 0.18 78)" }}
                />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                    <Star
                      key={k}
                      className="w-5 h-5 fill-current"
                      style={{ color: "oklch(0.78 0.18 78)" }}
                    />
                  ))}
                </div>

                <p className="font-body text-lg text-white/85 leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85))",
                      color: "oklch(0.18 0.04 280)",
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-lg">
                      {t.name}
                    </div>
                    <div
                      className="font-ui text-xs tracking-wide"
                      style={{ color: "oklch(0.78 0.18 78)" }}
                    >
                      {t.eventType}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function ContactSection() {
  const { actor } = useActor();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    preferredDate: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.eventType ||
      !formData.preferredDate
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!actor) {
      toast.error("Connection not ready. Please try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      await actor.submitInquiry(
        formData.name,
        formData.email,
        formData.phone,
        formData.eventType,
        formData.preferredDate,
        formData.message,
      );
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        preferredDate: "",
        message: "",
      });
      toast.success("Inquiry submitted! We'll contact you within 24 hours.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    background: "oklch(0.99 0.008 75)",
    borderColor: "oklch(0.88 0.025 295)",
    color: "oklch(0.18 0.04 280)",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
  };

  return (
    <section
      id="contact"
      className="py-24 section-pattern"
      style={{ background: "oklch(0.975 0.012 80)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Get In Touch"
          title="Book Your Event"
          subtitle="Ready to create magical memories? Fill out the form below and our team will get in touch with you shortly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <AnimatedSection className="lg:col-span-1">
            <div
              className="rounded-3xl p-8 h-full border shadow-luxury"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.28 0.14 295) 0%, oklch(0.22 0.12 285) 100%)",
                borderColor: "oklch(0.78 0.18 78 / 0.3)",
              }}
            >
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Contact Information
              </h3>
              <p className="font-body text-white/65 mb-8 text-sm">
                Reach us through any of these channels
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.78 0.18 78 / 0.2)" }}
                  >
                    <Phone
                      className="w-5 h-5"
                      style={{ color: "oklch(0.92 0.14 85)" }}
                    />
                  </div>
                  <div>
                    <p className="font-ui text-xs text-white/50 uppercase tracking-widest mb-1">
                      Phone
                    </p>
                    <p className="font-body text-white font-medium">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.78 0.18 78 / 0.2)" }}
                  >
                    <Mail
                      className="w-5 h-5"
                      style={{ color: "oklch(0.92 0.14 85)" }}
                    />
                  </div>
                  <div>
                    <p className="font-ui text-xs text-white/50 uppercase tracking-widest mb-1">
                      Email
                    </p>
                    <p className="font-body text-white font-medium break-all">
                      info@brightmagicevents.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.78 0.18 78 / 0.2)" }}
                  >
                    <MapPin
                      className="w-5 h-5"
                      style={{ color: "oklch(0.92 0.14 85)" }}
                    />
                  </div>
                  <div>
                    <p className="font-ui text-xs text-white/50 uppercase tracking-widest mb-1">
                      Location
                    </p>
                    <p className="font-body text-white font-medium">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div
                className="mt-10 pt-8 border-t"
                style={{ borderColor: "oklch(0.78 0.18 78 / 0.2)" }}
              >
                <p
                  className="font-display text-lg font-semibold mb-2"
                  style={{ color: "oklch(0.92 0.14 85)" }}
                >
                  Working Hours
                </p>
                <p className="font-body text-white/65 text-sm">
                  Monday – Saturday: 9:00 AM – 8:00 PM
                </p>
                <p className="font-body text-white/65 text-sm">
                  Sunday: By Appointment Only
                </p>
              </div>

              {/* Decorative stars */}
              <div className="mt-8 flex gap-2">
                {["r1", "r2", "r3", "r4", "r5"].map((k) => (
                  <Star
                    key={k}
                    className="w-5 h-5 fill-current"
                    style={{ color: "oklch(0.78 0.18 78)" }}
                  />
                ))}
                <span className="font-ui text-sm text-white/70 ml-1">
                  4.9/5 Rating
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.15} className="lg:col-span-2">
            <div
              className="rounded-3xl p-8 border shadow-luxury"
              style={{
                background: "oklch(0.99 0.008 75)",
                borderColor: "oklch(0.88 0.025 295)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.5, repeat: 2 }}
                      className="text-6xl mb-6"
                    >
                      ✨
                    </motion.div>
                    <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                      Thank You!
                    </h3>
                    <p className="font-body text-muted-foreground text-lg mb-2">
                      Your inquiry has been received.
                    </p>
                    <p className="font-body text-muted-foreground">
                      We'll contact you within{" "}
                      <strong style={{ color: "oklch(0.32 0.14 295)" }}>
                        24 hours
                      </strong>{" "}
                      to discuss your event.
                    </p>
                    <Button
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-8 font-ui font-semibold px-6 py-2 rounded-full border-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.18 78), oklch(0.92 0.14 85))",
                        color: "oklch(0.18 0.04 280)",
                      }}
                    >
                      Submit Another Inquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Full Name{" "}
                          <span style={{ color: "oklch(0.577 0.245 27.325)" }}>
                            *
                          </span>
                        </Label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          style={inputStyle}
                          className="rounded-xl h-12 font-body"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Email Address{" "}
                          <span style={{ color: "oklch(0.577 0.245 27.325)" }}>
                            *
                          </span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          style={inputStyle}
                          className="rounded-xl h-12 font-body"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Phone Number{" "}
                          <span style={{ color: "oklch(0.577 0.245 27.325)" }}>
                            *
                          </span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          required
                          style={inputStyle}
                          className="rounded-xl h-12 font-body"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="eventType"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Event Type{" "}
                          <span style={{ color: "oklch(0.577 0.245 27.325)" }}>
                            *
                          </span>
                        </Label>
                        <Select
                          value={formData.eventType}
                          onValueChange={(val) =>
                            setFormData({ ...formData, eventType: val })
                          }
                          required
                        >
                          <SelectTrigger
                            className="rounded-xl h-12 font-body"
                            style={inputStyle}
                          >
                            <SelectValue placeholder="Select event type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Haldi Ceremony">
                              🌻 Haldi Ceremony
                            </SelectItem>
                            <SelectItem value="Wedding">💍 Wedding</SelectItem>
                            <SelectItem value="Birthday Party">
                              🎂 Birthday Party
                            </SelectItem>
                            <SelectItem value="Corporate Event">
                              🏆 Corporate Event
                            </SelectItem>
                            <SelectItem value="Baby Shower">
                              🍼 Baby Shower
                            </SelectItem>
                            <SelectItem value="Anniversary">
                              ❤️ Anniversary
                            </SelectItem>
                            <SelectItem value="Other">✨ Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <Label
                          htmlFor="preferredDate"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Preferred Date{" "}
                          <span style={{ color: "oklch(0.577 0.245 27.325)" }}>
                            *
                          </span>
                        </Label>
                        <Input
                          id="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              preferredDate: e.target.value,
                            })
                          }
                          required
                          min={new Date().toISOString().split("T")[0]}
                          style={inputStyle}
                          className="rounded-xl h-12 font-body"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="font-ui text-sm font-medium text-foreground"
                      >
                        Message / Special Requirements
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your dream event — venue preferences, guest count, special themes, or any specific requirements..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={5}
                        style={inputStyle}
                        className="rounded-xl font-body resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      size="lg"
                      className="w-full font-ui font-semibold py-4 rounded-xl border-0 shadow-gold-lg hover:shadow-gold hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none text-base"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.32 0.14 295), oklch(0.42 0.16 280))",
                        color: "white",
                      }}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="animate-spin">✦</span>
                          Sending Inquiry...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 justify-center">
                          <Sparkles className="w-5 h-5" />
                          Send Inquiry
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.15 0.1 295) 0%, oklch(0.12 0.08 285) 100%)",
      }}
    >
      {/* Top decorative border */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(to right, oklch(0.78 0.18 78), oklch(0.92 0.14 85), oklch(0.78 0.18 78))",
        }}
      />

      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, oklch(0.78 0.18 78) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/assets/generated/bright-magic-events-logo-transparent.dim_400x150.png"
              alt="Bright Magic Events"
              className="h-16 w-auto max-w-[220px] object-contain mb-4 brightness-200"
            />
            <p
              className="font-display text-lg italic mb-4"
              style={{ color: "oklch(0.92 0.14 85)" }}
            >
              "Creating Magical Moments That Last Forever"
            </p>
            <p className="font-body text-white/55 text-sm leading-relaxed max-w-sm">
              Mumbai's premier event management company, dedicated to making
              every celebration extraordinary.
            </p>

            {/* Social / contact icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="tel:+919876543210"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "oklch(0.78 0.18 78 / 0.15)" }}
                aria-label="Call us"
              >
                <Phone
                  className="w-4 h-4"
                  style={{ color: "oklch(0.92 0.14 85)" }}
                />
              </a>
              <a
                href="mailto:info@brightmagicevents.com"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "oklch(0.78 0.18 78 / 0.15)" }}
                aria-label="Email us"
              >
                <Mail
                  className="w-4 h-4"
                  style={{ color: "oklch(0.92 0.14 85)" }}
                />
              </a>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.78 0.18 78 / 0.15)" }}
              >
                <MapPin
                  className="w-4 h-4"
                  style={{ color: "oklch(0.92 0.14 85)" }}
                />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-display text-lg font-bold mb-5"
              style={{ color: "oklch(0.92 0.14 85)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", id: "home" },
                { label: "Services", id: "services" },
                { label: "About Us", id: "about" },
                { label: "Gallery", id: "gallery" },
                { label: "Testimonials", id: "testimonials" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="font-ui text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span
                      className="text-xs group-hover:translate-x-1 transition-transform"
                      style={{ color: "oklch(0.78 0.18 78)" }}
                    >
                      ✦
                    </span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-display text-lg font-bold mb-5"
              style={{ color: "oklch(0.92 0.14 85)" }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Haldi Ceremony",
                "Wedding Ceremony",
                "Birthday Parties",
                "Corporate Events",
                "Baby Showers",
                "Anniversaries",
              ].map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollToSection("services")}
                    className="font-ui text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2 group text-left"
                  >
                    <span
                      className="text-xs group-hover:translate-x-1 transition-transform"
                      style={{ color: "oklch(0.78 0.18 78)" }}
                    >
                      ✦
                    </span>
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="my-10 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, oklch(0.78 0.18 78 / 0.3), transparent)",
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="font-ui text-white/45 text-center md:text-left">
            © {currentYear} Bright Magic Events. All rights reserved.
          </p>
          <p className="font-ui text-white/35 flex items-center gap-1">
            Built with{" "}
            <Heart
              className="w-3 h-3 inline fill-current"
              style={{ color: "oklch(0.7 0.2 25)" }}
            />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen font-body overflow-x-hidden">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.99 0.008 75)",
            border: "1px solid oklch(0.88 0.025 295)",
            color: "oklch(0.18 0.04 280)",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          },
        }}
      />

      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
