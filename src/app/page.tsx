"use client";

import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import NoSSR from "@/components/NoSSR";

const SplashCursor = dynamic(() => import("@/components/SplashCursor"), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  return (
    <div className="min-h-screen">
      <NoSSR>
        <SplashCursor />
      </NoSSR>
      <NoSSR>
        <Header />
      </NoSSR>
      <main>
        <NoSSR>
          <Hero />
        </NoSSR>
        <NoSSR>
          <Process />
        </NoSSR>
        <Portfolio />
        <NoSSR>
          <About />
        </NoSSR>
        <Pricing />
        <NoSSR>
          <FAQ />
        </NoSSR>
      </main>
      <NoSSR>
        <Footer />
      </NoSSR>
    </div>
  );
}