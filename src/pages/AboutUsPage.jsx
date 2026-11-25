// pages/AboutUsPage.jsx
import React from "react";
import HeroSection from "../components/AboutPage/HeroSection";
import StorySection from "../components/AboutPage/StorySection";
import ValuesSection from "../components/AboutPage/ValuesSection";
import TeamSection from "../components/AboutPage/TeamSection";
import StatsSection from "../components/AboutPage/StatsSection";
import ProcessSection from "../components/AboutPage/ProcessSection";
import CallToAction from "../Layout/CallToAction";
import CTASection from "../Layout/CTASection";
import FAQ from "../Layout/FAQ";

const AboutUsPage = () => {
  return (
    <div>
      <HeroSection />
      <div className="">
        <StorySection />
      </div>
      <div className="section-sm">
        <StatsSection />
      </div>
      <div className="section bg-page">
        <ProcessSection />
      </div>
      <div className=" section bg-surface">
        <TeamSection />
      </div>
      <div className=" section ">
        <FAQ />
      </div>
      <div className="relative mb-24" style={{ overflowAnchor: "none" }}>
        {/* <CallToAction /> */}
        <CTASection />
      </div>
    </div>
  );
};

export default AboutUsPage;