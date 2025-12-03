import React from 'react';
import Navbar from '../components/Navbar';
import FadeInWrapper from '../components/FadeInWrapper';
import { Helmet } from 'react-helmet-async';


const Home = () => {
    return (
        <>
            <Helmet>
                <title>Shipped Studio | Websites, SEO & Marketing That Actually Moves</title>
                <meta
                    name="description"
                    content="From idea to execution — Shipped Studio designs, builds and ships bold digital products for small businesses. Websites, SEO, strategy and ongoing support."
                />
                <link rel="canonical" href="https://shipped-studio.co.uk/" />
            </Helmet>
            <div>
                <Navbar />

                {/* Hero Section */}
                <section className="bg-custom-brown px-6 py-16 lg:py-24 lg:px-32 min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-end justify-between lg:pt-0">

                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-4/5 text-left">
                        <FadeInWrapper direction="left" trigger="load">
                            <h1 className="text-4xl md:text-6xl lg:text-[80px] 2xl:text-[105px] leading-none font-black uppercase text-black">
                                <span className="block">From Brief</span>
                                <span className="block">To Launch</span>
                                <span className="block">We Ship Code, SEO </span>
                                <span className="block">Marketing &amp; Strategy</span>
                            </h1>
                        </FadeInWrapper>
                    </div>

                    {/* Image Block */}
                    <div className="relative w-full lg:w-1/2 z-0 flex justify-center lg:justify-end min-w-0 lg:ml-[-200px]">
                        <FadeInWrapper direction="right" trigger="load" fullWidth>
                            <img
                                src="../assets/images/ship.png"
                                alt="Sailing Ship for all the projects we ship | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
                            />
                        </FadeInWrapper>
                    </div>

                </section>


                {/* Container Section */}
                <section className="bg-custom-orange px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between">

                    {/* Image Block */}
                    <div className="relative hidden md:w-full lg:w-1/2 z-0 md:flex justify-center lg:justify-start min-w-0 lg:ml-[-200px]">
                        <FadeInWrapper direction="left">
                            <img
                                src="../assets/images/container.png"
                                alt="Neatly Packed Container | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto -scale-x-100"
                            />
                        </FadeInWrapper>
                    </div>

                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-3/5 text-left">
                        <FadeInWrapper direction="right">
                            <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">
                                EVERY PROJECT, NEATLY&nbsp;PACKED &amp; FULLY&nbsp;DELIVERED.
                            </h2>
                        </FadeInWrapper>
                        <FadeInWrapper direction="up" delay={0.2}>
                            <div>
                                <p className="text-2xl mb-4">
                                    From high-performance websites to fully managed digital services, Shipped Studio helps small businesses thrive online. We build custom-coded platforms, optimise SEO, and handle the nitty-gritty of site management so you don’t have to.
                                </p>
                                <p className="text-2xl">
                                    Whether it’s a blazing-fast landing page, a robust web app, or ongoing technical support — we ship digital that delivers.
                                </p>
                            </div>
                        </FadeInWrapper>
                    </div>

                </section>


                {/* Lighthouse Section */}
                <section className="bg-custom-purple px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between">
                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-3/5 text-left">
                        <FadeInWrapper direction="left">
                            <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">

                                RAISE THE FLAG.<br /> SEND THE SIGNAL
                            </h2>
                        </FadeInWrapper>
                        <FadeInWrapper direction="up" delay={0.2}>
                            <div>
                                <p className="text-2xl mb-4">When you've got something worth saying, we help it travel.</p>
                                <p className="text-2xl mb-4">  Great marketing starts with clarity. From technical SEO audits to compelling email and social media campaigns, we help your business get seen, clicked, and remembered.</p>
                                <p className="text-2xl mb-4">We optimise content and code for Google while keeping the message human — no fluff, no jargon, just results that rank.</p>
                                <p className="text-2xl">No static. No wasted clicks. Just signal, not noise.</p>
                            </div>
                        </FadeInWrapper>
                    </div>

                    {/* Image Block */}
                    <div className="relative hidden md:w-full lg:w-1/2 z-0 md:flex justify-center lg:justify-end min-w-0 lg:ml-[200px]">
                        <FadeInWrapper direction="right" fullWidth>
                            <img
                                src="../assets/images/lighhouse.png"
                                alt="Send the Signal - a Lighthouse | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
                            />
                        </FadeInWrapper>
                    </div>
                </section>


                {/* Compass Section */}
                <section className="bg-custom-pink px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between">
                    {/* Image Block */}
                    <div className="relative hidden md:w-full lg:w-1/2 z-0 md:flex justify-center lg:justify-start min-w-0 lg:ml-[-200px]">
                        <FadeInWrapper direction="left">
                            <img
                                src="../assets/images/compass.png"
                                alt="Get some Navigation with our compass | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
                            />
                        </FadeInWrapper>
                    </div>

                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-3/5 text-left">
                        <FadeInWrapper direction="right">
                            <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">

                                BIG IDEAS NEED GOOD&nbsp;NAVIGATION.
                            </h2>
                        </FadeInWrapper>
                        <FadeInWrapper direction="up" delay={0.2}>
                            <div>
                                <p className="text-2xl mb-4">
                                    Your brand deserves more than cookie-cutter templates and ghosted freelancers.<br />
                                    We're the problem-solvers, the devs-who-get-marketing, the folks who'll optimise your site and send a cracking email campaign.
                                </p>
                                <p className="text-2xl">Whether it's SEO magic, social content, or clever automations — we'll get your message moving and keep it on-brand every step of the way.</p>
                            </div>
                        </FadeInWrapper>
                    </div>
                </section>


                {/* Anchor Section */}
                <section className="bg-custom-blue px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between">
                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-3/5 text-left">
                        <FadeInWrapper direction="left">
                            <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">

                                ENGINEERED TO SAIL. BUILT TO LAST.
                            </h2>
                        </FadeInWrapper>
                        <FadeInWrapper direction="up" delay={0.2}>
                            <div>
                                <p className="text-2xl mb-4">  Great websites aren't just pretty — they're fast, accessible, responsive, and optimised for search. That’s where we come in.</p>
                                <p className="text-2xl">  We engineer platforms that perform under pressure. Built to scale, tested to the edge, and ready for whatever the sea throws your way.</p>
                            </div>
                        </FadeInWrapper>
                    </div>

                    {/* Image Block */}
                    <div className="relative hidden md:w-full lg:w-1/2 z-0 md:flex justify-center lg:justify-end min-w-0 lg:ml-[200px]">
                        <FadeInWrapper direction="right" fullWidth>
                            <img
                                src="../assets/images/anchor.png"
                                alt="Built to Last - Anchor | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
                            />
                        </FadeInWrapper>
                    </div>
                </section>


                {/* Chest Section */}
                <section className="bg-white px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-end justify-between">
                    {/* Image Block */}
                    <div className="relative hidden md:w-full lg:w-1/2 z-0 md:flex justify-center lg:justify-start min-w-0 lg:ml-[-200px]">
                        <FadeInWrapper direction="left">
                            <img
                                src="../assets/images/chest.png"
                                alt="Unlock your brands treasure chest | Shipped Studio"
                                className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
                            />
                        </FadeInWrapper>
                    </div>

                    {/* Text Block */}
                    <div className="z-10 w-full lg:w-3/5 text-left">
                        <FadeInWrapper direction="right">
                            <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">

                                READY TO UNLOCK WHAT'S WAITING BELOW DECK?
                            </h2>
                        </FadeInWrapper>
                        <FadeInWrapper direction="up" delay={0.2}>
                            <div>
                                <p className="text-2xl mb-4">  Whether you’re starting fresh or levelling up, our handcrafted services are designed to grow with you.</p>
                                <p className="text-2xl mb-4">  Landing pages, full builds, strategy, or SEO — everything we ship is built with care, scale, and clarity in mind.</p>
                                <p className="text-2xl mb-4">Drop anchor with us and let's see what we can build together.</p>
                                <a
                                    href="/contact"
                                    className="inline-block border border-black text-black text-xl font-semibold px-6 py-3 rounded-md transition duration-300 hover:bg-black hover:text-white"
                                >
                                    Get in touch
                                </a>
                            </div>
                        </FadeInWrapper>
                    </div>
                </section>

            </div>



        </>

    );
};

export default Home;
