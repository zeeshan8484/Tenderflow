"use client";

import { useDemo } from "@/context/DemoContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RfxHero } from "@/components/rfx/RfxHero";
import { RfxStats } from "@/components/rfx/RfxStats";
import { RfxAutomation } from "@/components/rfx/RfxAutomation";
import { RfxAiCowrite } from "@/components/rfx/RfxAiCowrite";
import { RfxProjects } from "@/components/rfx/RfxProjects";
import { RfxMapping } from "@/components/rfx/RfxMapping";
import { RfxWorkspace } from "@/components/rfx/RfxWorkspace";
import { useEffect, useState } from "react";

export function RfxResponseManagementPageClient() {
  const { isAppActive, setAppActive } = useDemo();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Automatically launch sandbox if landing with hash #demo or #workspace
    if (typeof window !== "undefined" && (window.location.hash === "#demo" || window.location.hash === "#workspace")) {
      setAppActive(true);
    }
  }, [setAppActive]);

  if (!mounted) {
    return (
      <>
        <Navbar />
        <main className="pt-[68px]">
          <RfxHero />
          <RfxStats />
        </main>
        <Footer />
      </>
    );
  }

  if (isAppActive) {
    return <RfxWorkspace />;
  }

  return (
    <>
      <Navbar />
      <main className="pt-[68px]">
        <RfxHero />
        <RfxStats />
        <RfxAutomation />
        <RfxAiCowrite />
        <RfxProjects />
        <RfxMapping />
      </main>
      <Footer />
    </>
  );
}
