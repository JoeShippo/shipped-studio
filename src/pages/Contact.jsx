import React from 'react';
import Navbar from '../components/Navbar';
import { Helmet } from 'react-helmet-async';


const About = () => {
  return (
    <>
      <Helmet>
  <title>Contact Us | Shipped Studio</title>
  <meta
    name="description"
    content="Get in touch with Shipped Studio. Let’s talk websites, SEO, strategy or support — we’re here to help ship your next big idea."
  />
  <link rel="canonical" href="https://shipped-studio.co.uk/contact" />
</Helmet>
<div>
      <Navbar bgColor="bg-custom-pink" />
      {/* Hero Section */}
      <section className="bg-custom-pink px-6 py-16 lg:py-24 lg:px-32 md:min-h-[40vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
        <div className="z-10 w-full lg:w-3/5 text-left">
          <h1 className="text-4xl md:text-6xl lg:text-[110px] leading-none font-black uppercase text-black">
            Contact Us
          </h1>
          <div className="divider w-32 h-2 bg-black my-6 mb-8"></div>
          <h2 className="text-4xl md:text-6xl leading-none font-black text-black">
            Drop Anchor & Get in Touch
          </h2>
        </div>
        <div className="relative hidden md:w-full lg:w-1/3 z-0 md:flex">
          <img
            src="../assets/images/bottle-contact.png"
            alt="Drop us a message in a bottle | Shipped Studio"
            className="object-contain max-h-[500px] w-auto"
          />
        </div>
      </section>

      {/* Container Section */}

      <section className="bg-white px-6 py-16 lg:py-24 lg:px-32 relative overflow-hidden flex flex-col lg:flex-row items-start justify-between gap-12">
        {/* Left Column – Intro Copy */}
        <div className="w-full lg:w-1/3">
          <h3 className="text-4xl md:text-5xl mb-6 leading-tight font-black uppercase text-black">
            Got a project in the pipeline?
            Or just curious about what we can build together?
          </h3>
          <p className="text-xl text-gray-700 mb-4">
            Whether you’re ready to brief or just want to bounce ideas around, drop us a message and we’ll get back to you quicker than you can say “Ahoy.”
          </p>
          <p className="text-xl text-gray-700 mb-4">
            Prefer email? Fire one off to <a href="mailto:hello@shippedstudio.co.uk" className="text-blue-600 underline">hello@shippedstudio.co.uk</a>.
          </p>
          <p className="text-xl text-gray-700">
            Want to chat on socials? Find us here:<br />
            <a href="https://facebook.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Facebook</a>,<br />
            <a href="https://instagram.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Instagram</a>,<br />
            <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">LinkedIn</a>,<br />
            <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Twitter</a>
          </p>
        </div>

        {/* Right Column – Contact Form */}
        <div className="w-full lg:w-2/3">
  <form
    action="https://api.web3forms.com/submit"
    method="POST"
  >
    {/* Web3Forms Access Key */}
    <input type="hidden" name="access_key" value="ee17fc73-2072-4fb6-adbd-58f2d53f841b" />

    {/* Name */}
    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text text-xl font-semibold">Name</span>
      </label>
      <input
        type="text"
        name="name"
        required
        placeholder="Your name"
        className="input input-bordered w-full text-lg"
      />
    </div>

    {/* Email */}
    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text text-xl font-semibold">Email</span>
      </label>
      <input
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        className="input input-bordered w-full text-lg"
      />
    </div>

    {/* Service */}
    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text text-xl font-semibold">What are you looking for?</span>
      </label>
      <select
        name="service"
        required
        className="select select-bordered w-full text-lg"
      >
        <option>Web Development</option>
        <option>Site Management</option>
        <option>SEO & Optimisation</option>
        <option>Marketing Support</option>
        <option>Something Else</option>
      </select>
    </div>

    {/* Message */}
    <div className="form-control mb-6">
      <label className="label">
        <span className="label-text text-xl font-semibold">Message</span>
      </label>
      <textarea
        name="message"
        required
        className="textarea textarea-bordered w-full text-lg"
        rows="5"
        placeholder="Tell us about your project..."
      ></textarea>
    </div>

    {/* Submit */}
    <button
      type="submit"
      className="w-full text-black font-bold py-3 rounded-md transition-colors"
      style={{ backgroundColor: '#F66D9B' }}
      onMouseOver={e => e.currentTarget.style.backgroundColor = '#e45a89'}
      onMouseOut={e => e.currentTarget.style.backgroundColor = '#F66D9B'}
    >
      Send Message
    </button>
  </form>
</div>

      </section>
      

    </div>
    
    </>
    

  );
};

export default About;
