import React from "react";
import Navbar from "@/components/layout/Navbar";
import Services from "@/components/services/Services";
import Process from "@/components/home/Process";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Services & Disciplines | ANRIKA DIGITAL INNOVATION",
  description:
    "Explore our complete digital solutions: Website Development, Meta Ads, Photography & Videography, Creative Advertising, Social Media Management, and SEO.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] pt-16">
      <Navbar />
      <div className="pt-12">
        <Services />
        <Process />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}

