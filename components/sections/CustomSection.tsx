"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Award,
  Building2,
  CalendarDays,
  Eye,
  FileBadge,
  Layers3,
  Tag,
} from "lucide-react";
import type { Block, CustomSection } from "@/app/api/custom-sections/route";
import { Reveal } from "@/components/motion/TextReveal";

// ── Individual block renderers ────────────────────────────────────────────────

function HeadingBlock({ b }: { b: Block }) {
  const sizeMap = { h1: "text-4xl sm:text-5xl", h2: "text-3xl sm:text-4xl", h3: "text-2xl sm:text-3xl" };
  const alignMap = { left: "text-left", center: "text-center", right: "text-right" };
  const cls = `font-bold text-foreground ${sizeMap[b.level ?? "h2"]} ${alignMap[b.align ?? "center"]}`;
  const html = { __html: b.text ?? "" };
  if (b.level === "h1") return <h1 className={cls} dangerouslySetInnerHTML={html} />;
  if (b.level === "h3") return <h3 className={cls} dangerouslySetInnerHTML={html} />;
  return <h2 className={cls} dangerouslySetInnerHTML={html} />;
}

function CertificationsBlock({ b }: { b: Block }) {
  const certificates = b.certifications ?? [];
  const [selectedId, setSelectedId] = useState(certificates[0]?.id ?? "");
  const selected = certificates.find((certificate) => certificate.id === selectedId) ?? certificates[0];

  if (certificates.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center">
        <Award className="mx-auto mb-3 text-accent" size={32} />
        <p className="font-semibold text-foreground">No certificates added yet</p>
        <p className="mt-1 text-sm text-muted">Certificates will appear here when they are added.</p>
      </div>
    );
  }

  const openCertificate = (certificate = selected) => {
    const url = certificate?.imageUrl || certificate?.credentialUrl;
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-4xl border border-indigo-500/20 bg-[radial-gradient(circle_at_85%_10%,rgba(var(--accent-rgb),0.2),transparent_32%),var(--primary)] p-4 shadow-2xl shadow-yellow-950/20 sm:p-6 lg:p-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.65fr)]">
        <aside className="flex max-h-[min(680px,75vh)] flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 backdrop-blur-xl sm:p-4">
          <div className="mb-4 flex items-center gap-3 px-2">
            <Layers3 className="text-accent" size={24} />
            <h3 className="text-lg font-bold text-foreground">
              All Certificates <span className="text-accent">({certificates.length})</span>
            </h3>
          </div>
          <div className="min-h-0 space-y-3 overflow-y-auto pr-1">
            {certificates.map((certificate) => {
              const isSelected = certificate.id === selected?.id;
              const url = certificate.imageUrl || certificate.credentialUrl;
              return (
                <div
                  key={certificate.id}
                  className={`rounded-2xl border p-3 transition-all duration-300 ${
                    isSelected
                      ? "border-yellow-300 bg-yellow-400/10 shadow-[0_0_24px_rgba(var(--accent-rgb),0.4)]"
                      : "border-border bg-card hover:border-yellow-300/40 hover:bg-yellow-400/5"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(certificate.id)}
                    className="flex w-full items-center gap-3 text-left"
                    aria-pressed={isSelected}
                  >
                    <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--primary)]/30">
                      {certificate.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={certificate.imageUrl}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Award className="text-accent" size={28} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-bold text-foreground">
                        {certificate.title || "Certificate"}
                      </p>
                      {certificate.date && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                          <CalendarDays size={13} />
                          {certificate.date}
                        </p>
                      )}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => openCertificate(certificate)}
                    disabled={!url}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-semibold text-[var(--primary)] shadow-lg shadow-yellow-900/30 transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Eye size={14} />
                    View Certificate
                  </button>
                </div>
              );
            })}
          </div>
        </aside>

        <section className="grid min-h-105 gap-6 rounded-2xl border border-yellow-400/20 bg-card p-4 shadow-[0_0_45px_rgba(var(--accent-rgb),0.16)] sm:p-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(240px,0.75fr)] lg:p-8">
          <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--primary)]/30 p-3">
            <AnimatePresence mode="wait" initial={false}>
              {selected?.imageUrl ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selected.imageUrl}
                    alt={selected.title || "Certificate"}
                    className="max-h-155 w-full object-contain"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="certificate-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-muted"
                >
                  <FileBadge className="mx-auto mb-3 text-accent" size={48} />
                  <p>Certificate image unavailable</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected?.id || "certificate-details"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
            >
            <div className="mb-5 flex items-center gap-3">
              <Award className="text-accent" size={28} />
              <h3 className="text-xl font-bold text-foreground">Certificate Details</h3>
            </div>
            <div className="space-y-5">
              <DetailRow icon={<Layers3 size={18} />} label="Certificate Name" value={selected?.title} />
              <DetailRow icon={<Building2 size={18} />} label="Issuing Organization" value={selected?.issuer} />
              <DetailRow icon={<CalendarDays size={18} />} label="Issue Date" value={selected?.date} />
              <DetailRow icon={<Tag size={18} />} label="Credential ID" value={selected?.credentialId} />
              {selected?.description && (
                <DetailRow icon={<FileBadge size={18} />} label="Description" value={selected.description} />
              )}
            </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="border-b border-border pb-4">
      <p className="flex items-center gap-2 text-xs font-medium text-muted">
        <span className="text-accent">{icon}</span>
        {label}
      </p>
      <p className="mt-1 wrap-break-word text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function ParagraphBlock({ b }: { b: Block }) {
  const alignMap = { left: "text-left", center: "text-center", right: "text-right" };
  return (
    <p
      className={`text-muted leading-relaxed text-base ${alignMap[b.align ?? "left"]}`}
      dangerouslySetInnerHTML={{ __html: b.text ?? "" }}
    />
  );
}

function ImageBlock({ b }: { b: Block }) {
  if (!b.src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={b.src}
      alt={b.alt ?? ""}
      className="rounded-2xl object-cover max-w-full mx-auto"
      style={{ maxWidth: "100%" }}
    />
  );
}

function ButtonBlock({ b }: { b: Block }) {
  const base = "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200";
  const variant =
    b.variant === "outline"
      ? "border border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10"
      : "bg-indigo-600 hover:bg-indigo-500 text-[var(--primary)] shadow-lg shadow-indigo-500/25";
  return (
    <div className="flex justify-center">
      <a href={b.href ?? "#"} target="_blank" rel="noopener noreferrer" className={`${base} ${variant}`}>
        {b.label ?? "Click here"}
      </a>
    </div>
  );
}

function CardBlock({ b }: { b: Block }) {
  return (
    <div className="p-5 rounded-2xl border border-border bg-background hover:border-indigo-500/20 transition-all duration-300">
      {b.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={b.imageUrl} alt={b.title ?? ""} className="w-full h-36 object-cover rounded-xl mb-4" />
      )}
      {b.icon && <div className="text-3xl mb-3">{b.icon}</div>}
      {b.title && <h3 className="font-bold text-foreground mb-2">{b.title}</h3>}
      {b.description && <p className="text-sm text-muted leading-relaxed">{b.description}</p>}
      {b.href && (
        <a
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-3 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View →
        </a>
      )}
    </div>
  );
}

const SOCIAL_ICONS: Record<string, string> = {
  github:    "💻",
  linkedin:  "💼",
  twitter:   "🐦",
  x:         "✖️",
  youtube:   "▶️",
  instagram: "📸",
  facebook:  "📘",
  tiktok:    "🎵",
  discord:   "🎮",
  website:   "🌐",
  email:     "📧",
  other:     "🔗",
};

function SocialBlock({ b }: { b: Block }) {
  const icon = SOCIAL_ICONS[b.platform?.toLowerCase() ?? "other"] ?? "🔗";
  return (
    <div className="flex justify-center">
      <a
        href={b.url ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border bg-background hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-200 group"
      >
        <span className="text-xl">{icon}</span>
        <div>
          <p className="text-sm font-semibold text-foreground group-hover:text-indigo-400 transition-colors">
            {b.platform ?? "Social"}
          </p>
          {b.username && (
            <p className="text-xs text-muted">{b.username}</p>
          )}
        </div>
      </a>
    </div>
  );
}

function DividerBlock({ b }: { b: Block }) {
  const styleMap = {
    dashed: "border-dashed",
    dotted: "border-dotted",
    solid:  "border-solid",
  };
  return (
    <hr className={`border-t border-border ${styleMap[b.style ?? "solid"]} my-4`} />
  );
}

function GridBlock({ b }: { b: Block }) {
  const cols = b.columns === 3 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";
  return (
    <div className={`grid ${cols} gap-6`}>
      {(b.cards ?? []).map((card, i) => (
        <CardBlock key={i} b={card} />
      ))}
    </div>
  );
}

// ── Block dispatcher ──────────────────────────────────────────────────────────
function RenderBlock({ block, delay }: { block: Block; delay: number }) {
  const direction: "left" | "right" | "up" | "down" = block.type === "heading"
    ? "down"
    : block.type === "paragraph"
      ? "left"
      : block.type === "certifications"
        ? "right"
        : "up";

  return (
    <Reveal direction={direction} delay={delay}>
      {block.type === "heading"   && <HeadingBlock   b={block} />}
      {block.type === "paragraph" && <ParagraphBlock b={block} />}
      {block.type === "image"     && <ImageBlock     b={block} />}
      {block.type === "button"    && <ButtonBlock    b={block} />}
      {block.type === "card"      && <CardBlock      b={block} />}
      {block.type === "social"    && <SocialBlock    b={block} />}
      {block.type === "divider"   && <DividerBlock   b={block} />}
      {block.type === "grid"      && <GridBlock      b={block} />}
      {block.type === "certifications" && <CertificationsBlock b={block} />}
    </Reveal>
  );
}

// ── Main section renderer ─────────────────────────────────────────────────────
export function CustomSectionRenderer({ section }: { section: CustomSection }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const bgStyle = section.bgColor
    ? section.bgColor.startsWith("#") || section.bgColor.startsWith("rgb")
      ? { backgroundColor: section.bgColor }
      : {}
    : {};
  const bgClass = section.bgColor && !section.bgColor.startsWith("#") && !section.bgColor.startsWith("rgb")
    ? section.bgColor
    : "";

  return (
    <section
      id={section.sectionId}
      ref={ref}
      className={`py-24 px-4 sm:px-6 lg:px-8 ${bgClass}`}
      style={bgStyle}
    >
      <motion.div
        className="max-w-6xl mx-auto space-y-8"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4 }}
      >
        {section.blocks.map((block, i) => (
          <RenderBlock key={block.id ?? i} block={block} delay={i * 0.08} />
        ))}
      </motion.div>
    </section>
  );
}
