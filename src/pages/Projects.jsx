import React from 'react';
import Navbar from '../components/Navbar';
import CallToAction from '../components/CallToAction';
import { Helmet } from 'react-helmet-async';
import ProjectCard from '../components/ProjectCard'; // adjust path/name as needed

const projects = [
  {
    title: 'Brooks Landscaping',
    subheading: 'WEBSITE DESIGN & SEO CONTENT',
tech: ['Next.js', 'Tailwind CSS & DaisyUI', 'SEO Copywriting'],
description: [
  'We partnered with Brooks Landscaping to refresh and modernise their online presence, creating a clean, professional website that reflects the quality of their work. Working closely with the client, we developed a responsive design that showcases their services, highlights completed projects, and makes it easy for potential customers to get in touch. The site structure was refined for a smooth user journey, ensuring visitors can quickly find the information they need.',
  'Content was carefully crafted with SEO in mind, incorporating location-based keywords to help Brooks Landscaping rank for target areas across Milton Keynes, Bedfordshire, Buckinghamshire, and Northamptonshire. Each service page was built to balance strong visuals with clear, engaging copy, creating a consistent voice across the site. The end result is a modern, search-friendly platform that not only showcases their expertise but also helps drive new business.'
],
    ctaText: 'Visit Brooks Landscaping',
    ctaHref: 'https://brookslandscaping.co.uk',
    imageSrc: '../assets/projects/Brooks.png',
    imageAlt: 'Shipping Container for Brooks Landscaping | Shipped Studio',
  },
  {
    title: 'LuminEd',
    subheading: 'APP & WEBSITE DESIGN & DEVELOPMENT',
tech: ['React', 'React Native', 'Firebase', 'Tailwind CSS & DaisyUI', 'API Integration'],
description: [
  'We are building LuminEd, an education recruitment platform designed to connect schools directly with verified teaching and support staff — removing the need for traditional recruiters. From initial concept through to design and development, we created a clean, professional brand identity and a user-friendly platform that works seamlessly across web and mobile.',
  'Key features include secure user authentication, role-specific onboarding, detailed school and candidate profiles, job posting and application flows, and integrated review systems. The platform has been designed for scalability and SEO, ensuring it can grow alongside its user base. With LuminEd, we’re delivering a streamlined, cost-effective solution for recruitment in the education sector.'
],

    ctaText: 'Visit LuminEd',
    ctaHref: 'https://lumined.co.uk',
    imageSrc: '../assets/projects/LuminEd.png',
    imageAlt: 'Shipping Container for LuminEd | Shipped Studio',
    flip: true,
  },
  {
    title: 'Universal Dispense Systems (UDS)',
    subheading: 'WEBSITE Reconfiguration & CONTENT REWRITE',  
    tech: ['SEO', 'WordPress', 'Copywriting', 'Content Restructure'],
    description: [
  'For Universal Dispense Systems, we worked closely with their team to bring their WordPress website back up to a high, fully functioning standard. Working within their existing theme and design, we restructured content and refined the site’s flow so products were easier to explore and understand.',
  'Using detailed product information packs, we rewrote copy for their key ranges making technical information clear, consistent, and engaging.',
  'The new content combines precise specifications with a strong brand story, emphasising UDS’s UK manufacturing, custom branding options, and partnerships with global names. Each product page was optimised for both customers and search engines, creating a consistent voice across the site while improving clarity and discoverability. The result is a site that not only showcases their engineering expertise but also drives interest and confidence in their products.'
],

    ctaText: 'Visit UDS ',
    ctaHref: 'https://universaldispensesystems.com/',
    imageSrc: '../assets/projects/uds.png',
    imageAlt: 'Shipping Container for UDS | Shipped Studio',
  },
  {
    title: 'FootieTix',
subheading: 'APP & WEBSITE DESIGN & DEVELOPMENT',
tech: ['React', 'Firebase', 'Tailwind CSS & DaisyUI'],
description: [
  'We are developing FootieTix, a platform that makes it easier for football fans to access match tickets without paid club memberships. Starting as a web app with plans for iOS and Android, the platform connects directly with clubs to release face-value tickets to fans a few days before match day.',
  'The build includes secure payments, user authentication, gamification features like visiting all UK grounds, and a lottery system for free tickets. Designed with both fans and clubs in mind, FootieTix offers clubs new revenue streams and audience insights while giving fans a fairer, more accessible way to enjoy live football.'
],

    ctaText: 'Visit FootieTix',
    ctaHref: 'https://footietix.co.uk/',
    imageSrc: '../assets/projects/FootieTix.png',
    imageAlt: 'Shipping Container for FootieTix | Shipped Studio',
    flip: true,
  },
    {
    title: 'Emberton Fayre',
    subheading: 'Shopify Development & SEO CONTENT',
tech: ['Shopify', 'Liquid', 'SEO Copywriting'],
description: [
  'We work with Emberton Fayre, a UK-based food wholesaler, to optimise their Shopify ecommerce store and improve their online presence. Our work includes refining site structure, improving product presentation, and writing SEO-optimised descriptions for premium food and drink products to boost search rankings and drive trade enquiries.',
  'By focusing on strong storytelling, high-quality imagery, and clear product information, we’ve helped Emberton Fayre showcase their artisan range — from signature smoked garlic to award-winning sauces and snacks. The result is a more engaging, search-friendly store that reflects the quality of their products and supports their growth in the wholesale market.'
],
    ctaText: 'Visit Emberton Fayre',
    ctaHref: 'https://embertonfayre.com',
    imageSrc: '../assets/projects/EF.png',
    imageAlt: 'Shipping Container for Emberton Fayre | Shipped Studio',
  },
];

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Projects We've Shipped | Shipped Studio</title>
        <meta
          name="description"
          content="Explore the projects we've shipped — from high-performance websites to full-stack apps and ongoing site management."
        />
        <link rel="canonical" href="https://shipped-studio.co.uk/projects" />
      </Helmet>

      <div>
        <Navbar bgColor="bg-custom-brown" />

        {/* Hero Section */}
        <section className="bg-custom-brown px-6 py-16 lg:py-24 lg:px-32 md:min-h-[40vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between lg:pt-12">
          <div className="z-10 w-full lg:w-3/5 text-left">
            <h1 className="text-4xl md:text-6xl lg:text-[80px] 2xl:text-[105px] leading-none font-black uppercase text-black">
              Projects <br className="hidden md:block" /> We&apos;ve Shipped
            </h1>
            {/* <div className="divider w-32 h-2 bg-black my-6 mb-8"></div>
            <h2 className="text-4xl 2xl:text-6xl leading-none font-black text-black">
              Make Waves With<br /> Your Marketing
            </h2> */}
          </div>
          <div className="relative hidden md:w-full lg:w-1/3 z-0 md:flex">
            <img
              src="../assets/images/shipped.png"
              alt="Morse code graphic representing strategic marketing signals | Shipped Studio"
              className="object-contain max-h-[500px] w-auto"
              loading="lazy"
            />
          </div>
        </section>

        {/* Projects List */}
        {projects.map((p, idx) => (
          <ProjectCard key={p.title + idx} {...p} flip={idx % 2 === 1} />
        ))}

        <CallToAction />
      </div>
    </>
  );
};

export default Projects;
