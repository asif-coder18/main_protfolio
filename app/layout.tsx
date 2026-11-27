import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { DynamicFavicon } from "@/components/DynamicFavicon";
import { getDatabases, DATABASE_ID, COLLECTIONS, Query } from "@/lib/appwrite";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

async function getAboutMeta(): Promise<{ name: string; title: string; tagline: string }> {
  try {
    const db = getDatabases();
    const result = await db.listDocuments(DATABASE_ID, COLLECTIONS.ABOUT, [Query.limit(1)]);
    if (result.total === 0) throw new Error("No data");
    const doc = result.documents[0] as Record<string, unknown>;
    return {
      name: (doc.name as string) || "Asiful Maula Abir",
      title: (doc.title as string) || "Frontend Developer",
      tagline: (doc.tagline as string) || "I build fast, responsive, and user-friendly web applications.",
    };
  } catch {
    return { name: "Asiful Maula Abir", title: "Frontend Developer", tagline: "I build fast, responsive, and user-friendly web applications." };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { name, title, tagline } = await getAboutMeta();
  const fullTitle = `${name} | ${title}`;
  return {
    title: fullTitle,
    description: tagline,
    keywords: [name, title, "Next.js Specialist", "React", "TypeScript", "Tailwind CSS", "Web Developer"],
    authors: [{ name }],
    openGraph: {
      title: fullTitle,
      description: tagline,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: tagline,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          <DynamicFavicon />
          <ScrollProgress />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
