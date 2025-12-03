import React from 'react';
import Navbar from '../components/Navbar';
import CallToAction from '../components/CallToAction';
import { Helmet } from 'react-helmet-async';



const SEO = () => {
  return (
    <>
      <Helmet>
  <title>SEO Services | Shipped Studio</title>
  <meta
    name="description"
    content="Shipped Studio helps small businesses rank higher with technical SEO audits, on-page optimisation, local SEO setup and performance fixes."
  />
  <link rel="canonical" href="https://shipped-studio.co.uk/seo" />
</Helmet>

          <div>
      <Navbar bgColor="bg-custom-blue" />
      {/* Hero Section */}
      <section className="bg-custom-blue px-6 py-16 lg:py-24 lg:px-32 md:min-h-[40vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
        <div className="z-10 w-full lg:w-3/5 text-left">
        <h1 className="text-4xl md:text-6xl lg:text-[80px] 2xl:text-[105px] leading-none font-black uppercase text-black">
          SEO Services for Small Business
          </h1>
          <div className="divider w-32 h-2 bg-black my-6 mb-8"></div>
          <h2 className="text-4xl 2xl:text-6xl leading-none font-black text-black">
          Get Found. Load Fast. Stay Visible.
          </h2>
        </div>
        <div className="relative hidden md:w-full lg:w-1/3 z-0 md:flex">
          <img
            src="../assets/images/map-seo.png"
            alt="Illustration of SEO strategy and keyword mapping | Shipped Studio"
            className="object-contain max-h-[500px] w-auto"
          />
        </div>
      </section>

      {/* Container Section */}
      <section className="bg-white px-6 py-16 lg:py-24 lg:px-32 relative overflow-hidden flex flex-col lg:flex-row items-top justify-between">
        <div className="relative w-full lg:w-1/3 z-0 flex">
        <h3 className="text-4xl md:text-5xl 2xl:text-6xl mb-2 leading-none font-black uppercase text-black">
        Traffic That Grows.
          Optimisation That&nbsp;Makes Google&nbsp;Smile.
          </h3>
        </div>
        <div className="z-10 w-full lg:w-2/3 text-left">
          <p className="text-2xl mb-4">  A beautiful site is great — but only if people can find it. That’s where SEO comes in.          </p>
          <p className="text-2xl mb-10">  We optimise your website from the ground up: technical audits, lightning-fast speed, on-page improvements, mobile SEO, and local visibility. Whether you're a local business or a growing brand, our SEO services help you climb the search rankings without the fluff.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Row 1 */}
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Technical SEO Audits</h3>
              <p>We dig deep and find what’s holding your site back.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">On-Page Optimisation</h3>
              <p>Headings, meta tags, image alt text, internal links — all shipshape.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Speed & Core Web Vitals</h3>
              <p>Because Google (and your users) hate waiting.</p>
            </div>

            {/* Row 2 */}
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Mobile SEO</h3>
              <p>More than 60% of traffic happens at sea — okay, on mobile.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Structured Data & Schema</h3>
              <p>Help Google understand your content like a pro.</p>
            </div>
            <div className="bg-white/60 p-6 rounded shadow">
              <h3 className="text-xl font-bold mb-2 uppercase">Local SEO Setup</h3>
              <p>Get found in your area, especially if you're targeting a specific dock.</p>
            </div>
          </div>

        </div>
      </section>
      <CallToAction />
    </div> 
    </>

  );
};

export default SEO;
