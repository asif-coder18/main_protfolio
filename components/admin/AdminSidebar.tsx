"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Zap,
  FolderKanban,
  Briefcase,
  Mail,
  MessageSquare,
  ChevronRight,
  MonitorPlay,
  Settings,
  FileText,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const topNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/branding", label: "Brand Settings", icon: Settings },
];

const bottomNavItems = [
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/loader", label: "Loader Settings", icon: MonitorPlay },
  { href: "/admin/settings", label: "Account Settings", icon: Settings },
];

const sectionNavItems = {
  about: { href: "/admin/about", label: "About / Hero", icon: User },
  skills: { href: "/admin/skills", label: "Skills", icon: Zap },
  projects: { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  experience: { href: "/admin/experience", label: "Experience", icon: Briefcase },
  contact: { href: "/admin/contact", label: "Contact Info", icon: Mail },
} as const;

interface SectionOrderItem {
  id: string;
  label: string;
  order: number;
}

interface CustomAdminSection {
  _id?: string;
  sectionId: string;
  label: string;
  visible: boolean;
}

export function AdminSidebar() {
  const pathname = usePathname();
  const [brand, setBrand] = useState<any>(null);
  const [customSections, setCustomSections] = useState<CustomAdminSection[]>([]);
  const [sectionOrder, setSectionOrder] = useState<SectionOrderItem[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/branding").then((res) => res.json()),
      fetch("/api/custom-sections").then((res) => res.json()),
      fetch("/api/section-settings").then((res) => res.json()),
    ])
      .then(([brandData, sectionData, orderData]) => {
        if (!brandData.error) setBrand(brandData);
        if (Array.isArray(sectionData)) setCustomSections(sectionData);
        if (Array.isArray(orderData)) {
          setSectionOrder(orderData.sort((a, b) => a.order - b.order));
        }
      })
      .catch(console.error);
  }, []);

  const isActive = (item: { href: string; exact?: boolean }) => {
    if (item.exact) return pathname === item.href;
    return pathname.startsWith(item.href);
  };

  const orderedSectionItems = sectionOrder.flatMap((section) => {
    const builtIn = sectionNavItems[section.id as keyof typeof sectionNavItems];
    if (builtIn) {
      return [{ ...builtIn, label: section.label || builtIn.label }];
    }

    const custom = customSections.find((item) => item.sectionId === section.id);
    if (!custom?._id) return [];
    return [{
      href: `/admin/sections/custom?edit=${custom._id}`,
      label: section.label || custom.label,
      icon: FileText,
    }];
  });

  const renderNavItem = (item: {
    href: string;
    label: string;
    icon: typeof LayoutDashboard;
    exact?: boolean;
  }) => {
    const active = isActive(item);
    const ItemIcon = item.icon;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
          active
            ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/25"
            : "text-gray-400 hover:text-white hover:bg-gray-800/60 border border-transparent"
        }`}
      >
        <ItemIcon size={16} className={active ? "text-indigo-400" : "text-gray-500 group-hover:text-gray-300"} />
        <span className="flex-1 truncate">{item.label}</span>
        {active && <ChevronRight size={14} className="text-indigo-400" />}
      </Link>
    );
  };

  return (
    <aside className="h-screen w-64 shrink-0 overflow-y-auto bg-gray-950 border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link href="/admin" className="flex items-center gap-3 group">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 duration-300"
            style={{ 
              backgroundColor: brand?.brandColor ? `${brand.brandColor}20` : "rgba(var(--primary-rgb), 0.12)",
              color: brand?.brandColor || "var(--primary)"
            }}
          >
            {brand?.logoType === "image" && brand?.logoImage ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={brand.logoImage} alt="Logo" className="w-6 h-6 object-contain" />
              </>
            ) : (
              <Icon icon={brand?.icon || "lucide:code-2"} width={20} height={20} />
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">
              {brand?.brandName || "Portfolio"}
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium mt-0.5">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {topNavItems.map(renderNavItem)}
        {orderedSectionItems.map(renderNavItem)}
        {bottomNavItems.map(renderNavItem)}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-500 hover:text-gray-300 hover:bg-gray-800/40 transition-all duration-200"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          View Portfolio →
        </Link>
      </div>
    </aside>
  );
}
