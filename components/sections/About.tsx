"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { CharacterReveal, MaskReveal, Reveal, WordReveal } from "@/components/motion/TextReveal";

interface Stat { icon: string; number: string; suffix: string; label: string; }
interface Highlight { icon: string; title: string; desc: string; }

interface AboutData {
  sectionBadge?: string;
  sectionHeading?: string;
  sectionHighlight?: string;
  sectionDescription?: string;
  statusBadge?: string;
  name?: string;
  bio?: string[];
  profileImage2?: string;
  stats?: Stat[];
  highlights?: Highlight[];
}

const defaultStats: Stat[] = [
  { icon: "lucide:code-2", number: "50", suffix: "+", label: "Projects Built" },
  { icon: "lucide:coffee", number: "3", suffix: "+", label: "Years Experience" },
  { icon: "lucide:users", number: "20", suffix: "+", label: "Happy Clients" },
  { icon: "lucide:globe", number: "10", suffix: "+", label: "Countries Reached" },
];

const defaultHighlights: Highlight[] = [
  { icon: "lucide:zap", title: "Performance First", desc: "I optimize every byte for lightning-fast load times and smooth interactions." },
  { icon: "lucide:code-2", title: "Clean Code", desc: "Readable, maintainable, and well-documented code is my standard." },
  { icon: "lucide:award", title: "Best Practices", desc: "Accessibility, SEO, and security are built in from the start." },
];

const defaultBio = [
  "Hey! I'm Asiful Maula Abir, a frontend developer with a deep passion for building exceptional web experiences. I specialize in Next.js and React, crafting applications that are not just functional but truly delightful to use.",
  "I build fast, responsive, and user-friendly web applications — from sleek landing pages to complex SaaS platforms. I believe great software lives at the intersection of technical excellence and thoughtful design.",
  "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing knowledge through community discussions and side projects.",
];

function AnimatedCounter({ value, suffix, isInView, delay }: {
  value: string;
  suffix: string;
  isInView: boolean;
  delay: number;
}) {
  const reduceMotion = useReducedMotion();
  const numericValue = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
  const [count, setCount] = useState(reduceMotion ? numericValue : 0);

  useEffect(() => {
    if (!isInView || Number.isNaN(numericValue)) return;
    if (reduceMotion) {
      setCount(numericValue);
      return;
    }

    let frame = 0;
    let startTime: number | null = null;
    const duration = 900;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(numericValue * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    const timeout = window.setTimeout(() => {
      frame = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [delay, isInView, numericValue, reduceMotion]);

  return <>{Number.isNaN(numericValue) ? value : count}{suffix}</>;
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [data, setData] = useState<Required<AboutData>>({
    sectionBadge: "About Me",
    sectionHeading: "Passionate about",
    sectionHighlight: "great UX",
    sectionDescription: "A frontend developer who loves turning ideas into polished digital experiences.",
    statusBadge: "Open to opportunities",
    name: "Asiful Maula Abir",
    bio: defaultBio,
    profileImage2: "/profile1.jpg",
    stats: defaultStats,
    highlights: defaultHighlights,
  });
  const reduceMotion = useReducedMotion();

  const handleTiltMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${x * 4}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${y * -4}deg`);
    event.currentTarget.style.setProperty("--spot-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${(y + 0.5) * 100}%`);
  };

  const resetTilt = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--spot-x", "50%");
    event.currentTarget.style.setProperty("--spot-y", "50%");
  };

  useEffect(() => {
    fetch("/api/about", { cache: "no-store" })
      .then((r) => r.json())
      .then((json: AboutData) => {
        if (!json?.name) return;
        setData({
          sectionBadge: json.sectionBadge ?? "About Me",
          sectionHeading: json.sectionHeading ?? "Passionate about",
          sectionHighlight: json.sectionHighlight ?? "great UX",
          sectionDescription: json.sectionDescription ?? "A frontend developer who loves turning ideas into polished digital experiences.",
          statusBadge: json.statusBadge ?? "Open to opportunities",
          name: json.name ?? "Asiful Maula Abir",
          bio: json.bio?.length ? json.bio : defaultBio,
          profileImage2: json.profileImage2 ?? "/profile1.jpg",
          stats: json.stats?.length ? json.stats : defaultStats,
          highlights: json.highlights?.length ? json.highlights : defaultHighlights,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <Reveal direction="down" className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            {data.sectionBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {data.sectionHeading}{" "}
            <CharacterReveal className="gradient-text">{data.sectionHighlight}</CharacterReveal>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            {data.sectionDescription}
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-5 text-muted leading-relaxed text-base">
              {data.bio.map((para, i) => (
                <Reveal
                  key={`${para}-${i}`}
                  direction={i % 3 === 0 ? "left" : i % 3 === 1 ? "right" : "up"}
                  delay={i * 0.08}
                >
                  <MaskReveal>{para}</MaskReveal>
                </Reveal>
              ))}
            </div>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              {data.highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20, scale: 0.98 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  onMouseMove={handleTiltMove}
                  onMouseLeave={resetTilt}
                  style={{
                    transform: "perspective(900px) rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))",
                    transformStyle: "preserve-3d",
                    background: "radial-gradient(160px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(var(--accent-rgb),0.12), transparent 70%)",
                  }}
                  className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-border p-4 transition-[transform,border-color,box-shadow] duration-300 hover:border-indigo-500/30 hover:shadow-lg"
                >
                  <div className="relative z-10 w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20 transition-colors duration-200">
                    <Icon icon={item.icon} className="text-xl text-indigo-400" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-semibold text-foreground mb-1">
                      <WordReveal>{item.title}</WordReveal>
                    </h3>
                    <MaskReveal className="text-sm text-muted">{item.desc}</MaskReveal>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats + Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar */}
            <div
              className="relative"
              onMouseMove={handleTiltMove}
              onMouseLeave={resetTilt}
              style={{ perspective: "900px" }}
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.94, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                transition={{ duration: 1, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
                className="absolute -inset-3 rounded-2xl border border-[var(--accent)]/35 shadow-[0_0_26px_rgba(var(--accent-rgb),0.18)]"
                style={{ transform: "rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))" }}
              />
              <motion.div
                animate={reduceMotion ? { y: 0 } : { y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 1 }}
              >
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.25, delay: 0.65, ease: "easeOut" }}
                  className="group relative w-56 h-56 overflow-hidden rounded-2xl border border-indigo-500/20"
                  whileHover={{ scale: 1.03 }}
                  style={{
                    transform: "perspective(900px) rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))",
                    transformStyle: "preserve-3d",
                  }}
                >
                {(data.profileImage2 || "/profile1.jpg") && (
                  <Image
                    src={data.profileImage2 || "/profile1.jpg"}
                    alt={data.name || "Profile"}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                </motion.div>
              </motion.div>
              <div className="absolute -inset-3 rounded-2xl border border-indigo-500/10 -z-10" />
              <div className="absolute -inset-6 rounded-2xl border border-purple-500/5 -z-20" />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border text-xs font-medium whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {data.statusBadge ?? "Open to opportunities"}
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {data.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  onMouseMove={handleTiltMove}
                  onMouseLeave={resetTilt}
                  style={{
                    transform: "perspective(900px) rotateX(var(--tilt-y, 0deg)) rotateY(var(--tilt-x, 0deg))",
                    transformStyle: "preserve-3d",
                  }}
                  className="p-4 rounded-xl border border-border bg-card text-center hover:border-indigo-500/30 transition-[transform,border-color] duration-300 group"
                >
                  <div className="mb-2 group-hover:scale-110 transition-transform duration-200">
                    <Icon icon={stat.icon} className="text-2xl text-indigo-400 mx-auto" />
                  </div>
                  <div className="text-2xl font-bold gradient-text">
                    <AnimatedCounter value={stat.number} suffix={stat.suffix} isInView={isInView} delay={0.5 + i * 0.1} />
                  </div>
                  <MaskReveal className="text-xs text-muted mt-1">{stat.label}</MaskReveal>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
