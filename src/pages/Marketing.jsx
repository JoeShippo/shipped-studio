import React from 'react';
import Navbar from '../components/Navbar';
import CallToAction from '../components/CallToAction';
import { Helmet } from 'react-helmet-async';



const Marketing = () => {
  return (
    <>
    <Helmet>
  <title>Marketing Services | Shipped Studio</title>
  <meta
    name="description"
    content="We create marketing campaigns that move — from high-converting landing pages to scroll-stopping social media, email automations, and content strategy."
  />
  <link rel="canonical" href="https://shipped-studio.co.uk/marketing" />
</Helmet>


<div>
      <Navbar bgColor="bg-custom-orange" />
      {/* Hero Section */}
      <section className="bg-custom-orange px-6 py-16 lg:py-24 lg:px-32 md:min-h-[40vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
        <div className="z-10 w-full lg:w-3/5 text-left">
        <h1 className="text-4xl md:text-6xl lg:text-[80px] 2xl:text-[105px] leading-none font-black uppercase text-black">
          Marketing Services
          </h1>
          <div className="divider w-32 h-2 bg-black my-6 mb-8"></div>
          <h2 className="text-4xl 2xl:text-6xl leading-none font-black text-black">
            Make Waves With<br/> Your Marketing
          </h2>
        </div>
        <div className="relative hidden md:w-full lg:w-1/3 z-0 md:flex">
          <img
            src="../assets/images/morse-marketing.png"
            alt="Morse code graphic representing strategic marketing signals | Shipped Studio"
            className="object-contain max-h-[500px] w-auto"
          />
        </div>
      </section>

      {/* Container Section */}
      <section className="bg-white px-6 py-16 lg:py-24 lg:px-32 relative overflow-hidden flex flex-col lg:flex-row items-top justify-between">
        <div className="relative w-full lg:w-1/3 z-0 flex">
        <h3 className="text-4xl md:text-5xl 2xl:text-6xl mb-2 leading-none font-black uppercase text-black">
        Data-Driven Campaigns. Creative Strategy. Marketing That Delivers.
          </h3>
        </div>
        <div className="z-10 w-full lg:w-2/3 text-left">
          <p className="text-2xl mb-4">  We don’t do fluff. We craft data-led marketing campaigns that make an impact — across inboxes, social feeds, and customer journeys.</p>
          <p className="text-2xl mb-10">  Whether it’s building smart email automations, running scroll-stopping ads, or delivering consistent social content, Shipped Studio helps brands stand out and scale up with ease.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Email Marketing</h3>
              <p>Campaigns, automations, and flows that actually get opened.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Social Media</h3>
              <p>Tailored content and consistent posting — minus the stress.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Content Planning</h3>
              <p>Calendars, templates, and creative ideas that align with your brand.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Landing Pages</h3>
              <p>Optimised pages that convert — designed, built, and shipped.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-2 uppercase">Paid Ads</h3>
            <p>Highly targeted ad campaigns that balance performance with creative flair.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Platform Setup & Optimisation</h3>
              <p>We get you set up and set to scale (Meta, Mailchimp, ConvertKit & more).</p>
            </div>
          </div>
        </div>
      </section>
      <CallToAction />

    </div>   
    </>

  );
};

export default Marketing;
