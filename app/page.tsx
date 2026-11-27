import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { DynamicSections } from "@/components/DynamicSections";
import { GlobalTextAnimation } from "@/components/motion/GlobalTextAnimation";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <GlobalTextAnimation />
      <Navbar />
      <main>
        <DynamicSections />
      </main>
      <Footer />
    </>
  );
}
