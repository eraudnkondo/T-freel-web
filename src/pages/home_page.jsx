import React from 'react';
import AppBar from "../components/app_bar";
import Hero from "../components/hero";
import WhyUs from "../components/why_us";
import Testimonials from "../components/testimony";

function HomePage() {
  return (
    <>
      <AppBar />
      <div className="relative isolate px-6 pt-14 lg:px-8 m-10">
        <Hero></Hero>
      </div>
      <WhyUs></WhyUs>
      <Testimonials></Testimonials>
    </>
  );
}

export default HomePage;
