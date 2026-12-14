"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import AnrikaCinematicHero from "@/components/cinematic/AnrikaCinematicHero";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Portfolio from "@/components/portfolio/Portfolio";
import CreativeStudio from "@/components/cinematic/CreativeStudio";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [inquiryService, setInquiryService] = useState<string>("Website Development");

  const handleSelectService = (serviceTitle: string) => {
    setInquiryService(serviceTitle);
  };

  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] flex flex-col justify-between selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />
      <AnrikaCinematicHero />
      <About />
      <Services onSelectService={handleSelectService} />
      <Portfolio />
      <CreativeStudio />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <Contact selectedService={inquiryService} />
      <Footer />
    </main>
  );
}
