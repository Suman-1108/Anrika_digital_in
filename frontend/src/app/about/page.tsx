import React from "react";
import Navbar from "@/components/layout/Navbar";
import AboutPageContent from "@/components/about/AboutPageContent";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "About Us | ANRIKA DIGITAL INNOVATION — Story, Vision, Mission & Values",
  description:
    "Discover ANRIKA DIGITAL INNOVATION's company background, story, vision, mission, core values, and strategic objectives. Established 2026.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] pt-20">
      <Navbar />
      <AboutPageContent />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </main>
  );
}
