"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Mail, Sparkles, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons/SocialIcons";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface AboutData {
  name?: string;
  greeting?: string;
  title?: string;
  subtitle?: string;
  location?: string;
  tagline?: string;
  profileImage?: string;
  availableForWork?: boolean;
  githubUrl?: string;
  linkedinUrl?: string;
  emailAddress?: string;
  floatingBadge1?: string;
  floatingBadge2?: string;
  statusBadge?: string;
}

const defaults: Required<AboutData> = {
  name: "Asiful Maula Abir",
  greeting: "Hi there, I'm",
  title: "Frontend Developer",
  subtitle: "Next.js Specialist",
  location: "Savar, Dhaka, Bangladesh",
  tagline: "I build fast, responsive, and user-friendly web applications. Passionate about crafting clean, modern interfaces and turning complex ideas into seamless digital experiences.",
  profileImage: "",
  availableForWork: true,
  githubUrl: "https://github.com/asif-coder18",
  linkedinUrl: "https://www.linkedin.com/feed/",
  emailAddress: "maulaasiful@gmail.com",
  floatingBadge1: "Next.js Dev",
  floatingBadge2: "Clean UI",
  statusBadge: "Open to opportunities",
};

export function Hero() {
  const [data, setData] = useState<Required<AboutData>>(defaults);
  const [aboutLoaded, setAboutLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const profileAreaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: profileAreaRef,
    offset: ["start end", "end start"],
  });
  const profileParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const profileParallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  useEffect(() => {
    fetch("/api/about", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("Could not load about data");
        return r.json();
      })
      .then((json) => {
        if (json && json.name) {
          setData({ ...defaults, ...json, profileImage: json.profileImage || "/profile.jpg" });
        } else {
          setData({ ...defaults, profileImage: "/profile.jpg" });
        }
      })
      .catch(() => {
        setData({ ...defaults, profileImage: "/profile.jpg" });
      })
      .finally(() => setAboutLoaded(true));
  }, []);

  const scrollToSection = (href: string, subject?: string) => {
    if (href === "#contact" && subject) {
      window.dispatchEvent(new CustomEvent("set-contact-subject", { detail: subject }));
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { icon: GithubIcon, href: data.githubUrl, label: "GitHub" },
    { icon: LinkedinIcon, href: data.linkedinUrl, label: "LinkedIn" },
    { icon: MailIcon, href: `mailto:${data.emailAddress}`, label: "Email" },
  ];
  const nameParts = (data.name || "Asiful Maula Abir").split(" ");
  const firstName = nameParts[0];
  const remainingName = nameParts.slice(1);

  const handleCardPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * 12);
    rotateX.set(y * -12);
    event.currentTarget.style.setProperty("--spot-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${(y + 0.5) * 100}%`);
  };

  const resetCardTilt = (event?: React.PointerEvent<HTMLDivElement>) => {
    rotateX.set(0);
    rotateY.set(0);
    event?.currentTarget.style.setProperty("--spot-x", "50%");
    event?.currentTarget.style.setProperty("--spot-y", "50%");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden hero-gradient grid-pattern"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-yellow-500/10 blur-3xl"
          style={{ top: "10%", left: "5%" }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full bg-yellow-400/5 blur-3xl"
          style={{ bottom: "20%", right: "5%" }}
          animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-amber-400/5 blur-3xl"
          style={{ top: "50%", left: "50%" }}
          animate={{ x: [0, 15, 0], y: [0, -25, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Text content ── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">

            {/* Available badge */}
            {data.availableForWork && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30 text-sm text-indigo-400 mb-6"
              >
                <Sparkles size={14} />
                Available for freelance work
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </motion.div>
            )}

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-lg text-muted font-medium mb-2"
            >
              {data.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
              }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight"
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="inline-block gradient-text"
              >
                {firstName}
              </motion.span>
              <br />
              <span className="text-foreground">
                {remainingName.map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    variants={{
                      hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
                      visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                    }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {word}{index < remainingName.length - 1 ? "\u00a0" : ""}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-2 text-lg sm:text-xl font-medium text-muted mb-3"
            >
              <span className="w-8 h-px bg-indigo-500" />
              {data.title}
              {data.subtitle && (
                <>
                  <span className="text-indigo-400">|</span>
                  {data.subtitle}
                </>
              )}
            </motion.div>

            {/* Location */}
            {data.location && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex items-center gap-1.5 text-sm text-muted mb-6"
              >
                <MapPin size={14} className="text-indigo-400" />
                {data.location}
              </motion.div>
            )}

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base text-muted max-w-lg mb-8 leading-relaxed"
            >
              {data.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
            >
              <motion.button
                onClick={() => scrollToSection("#projects")}
                className="group flex items-center gap-2 px-7 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-200 glow-sm"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
                <ArrowDown size={15} className="group-hover:translate-y-1 transition-transform duration-200" />
              </motion.button>
              <motion.button
                onClick={() => scrollToSection("#contact", "General Inquiry / Let's Connect")}
                className="flex items-center gap-2 px-7 py-3 rounded-xl border border-border hover:border-indigo-500/50 text-foreground font-semibold text-sm transition-all duration-200 hover:bg-indigo-500/5"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={15} />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex items-center gap-3"
            >
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={label.toLowerCase() === "email" ? "#contact" : href}
                  target={label.toLowerCase() !== "email" && href.startsWith("http") ? "_blank" : undefined}
                  rel={label.toLowerCase() !== "email" && href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={label.toLowerCase() === "email" ? (event) => {
                    event.preventDefault();
                    window.dispatchEvent(new CustomEvent("focus-contact-form"));
                  } : undefined}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass border border-border flex items-center justify-center text-muted hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-200"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon width={18} height={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Interactive profile card ── */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex items-center justify-center order-1 lg:order-2"
          >
            <motion.div
              ref={profileAreaRef}
              className="relative w-[min(82vw,22rem)] aspect-square"
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetCardTilt}
              style={{
                perspective: "1200px",
                y: shouldReduceMotion ? 0 : profileParallaxY,
                scale: shouldReduceMotion ? 1 : profileParallaxScale,
              }}
            >
              <motion.div
                className="pointer-events-none absolute -inset-8 rounded-full opacity-60 blur-2xl"
                style={{
                  background: "radial-gradient(180px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(var(--accent-rgb),0.24), rgba(var(--secondary-rgb),0.12) 42%, transparent 72%)",
                }}
              />
              <motion.div
                animate={shouldReduceMotion ? { rotate: 0 } : { rotate: 360 }}
                transition={{ duration: 18, repeat: shouldReduceMotion ? 0 : Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-[3px] rounded-full opacity-80"
                style={{
                  background: "conic-gradient(from 220deg, transparent 0deg, var(--primary) 95deg, var(--accent) 155deg, transparent 235deg)",
                  maskImage: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  maskComposite: "exclude",
                  padding: "2px",
                }}
              />
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -6, 0] }}
                transition={{ duration: 0.8, delay: 0.35 }}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="group relative h-full w-full overflow-visible rounded-full border border-[var(--primary)] bg-[var(--primary)]/85 p-3 shadow-[0_30px_70px_rgba(var(--secondary-rgb),0.35)] backdrop-blur-xl"
              >
                <div className="pointer-events-none absolute inset-3 rounded-full border border-[var(--accent)]/25" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--accent)]/15 blur-3xl" />
                <div className="pointer-events-none absolute bottom-5 left-5 h-px w-20 bg-[var(--accent)]/70" />
                <div className="pointer-events-none absolute right-5 top-5 h-16 w-px bg-[var(--accent)]/50" />

                <motion.div
                  initial={shouldReduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 1.05, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
                  className="relative h-full w-full overflow-hidden rounded-full bg-[var(--primary)]"
                >
                  <motion.div
                    initial={shouldReduceMotion ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, delay: 0.45, ease: "easeOut" }}
                    className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  >
                    {aboutLoaded && data.profileImage ? (
                      <Image
                        src={data.profileImage}
                        alt={data.name || "Profile"}
                        fill
                        className="object-cover object-top"
                        priority
                      />
                    ) : (
                      <div className="h-full w-full animate-pulse bg-[var(--primary)]" aria-hidden="true" />
                    )}
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--primary)]/55 via-transparent to-[var(--accent)]/10" />
                </motion.div>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, x: [0, 5, 0], y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 4.8, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.55 }}
                className="absolute -top-5 left-1/2 -ml-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent)]/50 bg-[var(--primary)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.28)] sm:-top-7 sm:-ml-7 sm:h-14 sm:w-14"
                aria-label="Next.js"
              >
                <Icon icon="logos:nextjs-icon" width={28} height={28} />
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, x: [0, -7, 0], y: [0, 8, 0], rotate: [0, -4, 0] }}
                transition={{ duration: 5.8, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.75 }}
                className="absolute -left-5 top-1/2 -mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent)]/50 bg-[var(--primary)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.28)] sm:-left-7 sm:-mt-7 sm:h-14 sm:w-14"
                aria-label="Python"
              >
                <Icon icon="logos:python" width={28} height={28} />
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, x: [0, 7, 0], y: [0, -7, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 6.4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.95 }}
                className="absolute -bottom-5 right-1/4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent)]/50 bg-[var(--primary)] text-[var(--accent)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.28)] sm:-bottom-7 sm:h-14 sm:w-14"
                aria-label="Artificial Intelligence"
              >
                <Icon icon="lucide:brain-circuit" width={28} height={28} />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll down</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center pt-1.5"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1 h-2 rounded-full bg-[var(--accent)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
