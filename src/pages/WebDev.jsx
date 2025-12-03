import React from 'react';
import Navbar from '../components/Navbar';
import CallToAction from '../components/CallToAction';
import { Helmet } from 'react-helmet-async';



const WebDevelopment = () => {
  return (
    <>
      <Helmet>
  <title>Website Development | Shipped Studio</title>
  <meta
    name="description"
    content="Shipped Studio builds fast, responsive, SEO-friendly websites with clean code, accessibility best practices, and ongoing site management."
  />
  <link rel="canonical" href="https://shipped-studio.co.uk/web-development" />
</Helmet>


          <div>
      <Navbar bgColor="bg-custom-pink" />
      {/* Hero Section */}
      <section className="bg-custom-pink px-6 py-16 lg:py-24 lg:px-32 md:min-h-[40vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
        <div className="z-10 w-full lg:w-3/5 text-left">

        <h1 className="text-4xl md:text-6xl lg:text-[80px] 2xl:text-[105px] leading-none font-black uppercase text-black">
          Website Development for Small Businesses
          </h1>
          <div className="divider w-32 h-2 bg-black my-6 mb-8"></div>
          <h2 className="text-4xl 2xl:text-6xl leading-none font-black text-black">
          Built to Sail. Designed to Last.
          </h2>
        </div>
        <div className="relative hidden md:w-full lg:w-1/3 z-0 md:flex">
          <img
            src="../assets/images/boat-dock.png"
            alt="Illustration of a boat in dock like a website getting looked after | Shipped Studio"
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
          <p className="text-2xl mb-4">  Whether you're after a pixel-perfect portfolio, a fully custom small business site, or a reliable partner to keep your website updated — we’ve got you.

          </p>
          <p className="text-2xl mb-10">  We develop lightning-fast, SEO-ready websites using clean code, responsive layouts, and scalable structure. Once your site is live, we don’t disappear — we offer hands-on support, updates, and technical maintenance to keep your site seaworthy long term.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
  {/* Row 1 */}
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Custom Web Development</h3>
    <p>Bespoke builds tailored to your brand — no cookie cutters here.</p>
  </div>
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Responsive Design</h3>
    <p>Optimised for all devices, from ship cabins to skyscrapers.</p>
  </div>
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Performance & Speed Optimisation</h3>
    <p>Because slow sites sink.</p>
  </div>

  {/* Row 2 */}
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Ongoing Site Management</h3>
    <p>We handle updates, plugin wrangling, and minor fixes.</p>
  </div>
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Accessibility & Best Practice</h3>
    <p>Clean, clear code that works for everyone.</p>
  </div>
  <div className="bg-white/60 p-6 rounded shadow">
    <h3 className="text-xl font-bold mb-2 uppercase">Hosting & Domain Setup Help</h3>
    <p>Not sure how to set sail? We’ll guide you through it.</p>
  </div>
</div>


        </div>
      </section>
      <CallToAction />

    </div>  
    
    </>

  );
};

export default WebDevelopment;
