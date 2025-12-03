import React from 'react';
import Navbar from '../components/Navbar';
import { Helmet } from 'react-helmet-async';


const About = () => {
  return (
    <>
    <Helmet>
  <title>Privacy Policy | Shipped Studio</title>
  <meta
    name="description"
    content="Read our privacy policy to understand how Shipped Studio collects, stores, and protects your data when you use our website or contact us."
  />
  <link rel="canonical" href="https://shipped-studio.co.uk/privacy-policy" />
</Helmet>

<div>
      <Navbar bgColor="bg-white" />
      {/* Hero Section */}
      <section className="bg-white px-6 py-16 lg:py-24 lg:px-32 md:min-h-[10vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
        <div className="z-10 w-full lg:w-3/5 text-left">
          <h1 className="text-4xl md:text-6xl lg:text-[110px] mb-4 leading-none font-black uppercase text-black">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-700"><strong>Effective Date:</strong> April 2025</p>
        </div>
      </section>

      {/* Container Section */}

      <section className="bg-white px-6 py-16 lg:pt-0 lg:py-24 lg:px-32 relative overflow-hidden flex flex-col lg:flex-row items-start justify-between gap-12">
        <div className="w-full">

          <p className="text-xl text-gray-700 mb-4">At <strong>Shipped Studio</strong>, we respect your privacy and are committed to protecting any personal data you share with us. This Privacy Policy outlines what information we collect, how we use it, and your rights.</p>

          <h2 className="text-xl mb-2 leading-tight font-black uppercase text-black">1. Analytics</h2>
          <p className="text-xl text-gray-700 mb-4">We use <strong>Plausible Analytics</strong> to collect anonymous usage data to help us understand how visitors interact with our website. Plausible is a privacy-focused analytics tool that <strong>does not use cookies</strong> and <strong>does not collect any personally identifiable information</strong>.</p>
          <p className="text-xl text-gray-700 mb-4">All data is aggregated and anonymised. You can learn more here: <a href="https://plausible.io/privacy" target="_blank" rel="noopener noreferrer">https://plausible.io/privacy</a></p>

          <h2 className="text-xl mb-2 leading-tight font-black uppercase text-black">2. Contact Forms</h2>
          <p className="text-xl text-gray-700 mb-4">When you submit a form on our site, your message is securely sent via the <strong>Web3Forms API</strong>. We collect only the data you choose to provide (e.g., name, email address, and message content). This data is used solely to respond to your enquiry and is not shared or used for marketing without your consent.</p>
          <p className="text-xl text-gray-700 mb-4">Web3Forms handles submissions securely and complies with GDPR. Learn more here: <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">https://web3forms.com/privacy</a></p>

          <h2 className="text-xl mb-2 leading-tight font-black uppercase text-black">3. Cookies</h2>
          <p className="text-xl text-gray-700 mb-4">Our website <strong>does not use cookies</strong> for tracking, analytics, or advertising.</p>

          <h2 className="text-xl mb-2 leading-tight font-black uppercase text-black">4. Your Data Rights</h2>
          <p className="text-xl text-gray-700">Under the UK General Data Protection Regulation (UK GDPR), you have the right to:</p>
          <ul class="list-disc list-inside">
            <li className="text-xl text-gray-700">Access the personal data we hold about you</li>
            <li className="text-xl text-gray-700">Request correction or deletion of your data</li>
            <li className="text-xl text-gray-700 mb-4">Object to or restrict processing in certain circumstances</li>
          </ul>
          <p className="text-xl text-gray-700 mb-4">To exercise any of these rights, please contact us at: <a href="mailto:hello@shipped-studio.co.uk">hello@shipped-studio.co.uk</a></p>

          <h2 className="text-xl mb-2 leading-tight font-black uppercase text-black">5. Changes to This Policy</h2>
          <p className="text-xl text-gray-700 mb-4">We may update this Privacy Policy from time to time. The latest version will always be available on this page with the effective date clearly noted.</p>


        </div>


      </section>

    </div>

    
    </>

  );
};

export default About;
