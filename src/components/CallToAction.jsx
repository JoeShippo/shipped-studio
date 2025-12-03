import React from "react";
import FadeInWrapper from "./FadeInWrapper";

const CallToAction = ({
  heading,
  paragraph1,
  paragraph2,
  paragraph3,
  buttonText,
  buttonLink,
  imageSrc,
  imageAlt,
}) => {
  return (
    <section className="bg-custom-brown border-b-1 px-6 py-16 lg:py-24 lg:px-32 relative overflow-hidden flex flex-col lg:flex-row items-end justify-between">
      {/* Image Block */}
      <div className="relative w-full lg:w-1/3 z-0 flex lg:justify-start min-w-0">
        <FadeInWrapper direction="left">
          <img
            src={imageSrc || "../assets/images/chest.png"}
            alt={imageAlt || "Unlock Your Sites Treasure Chest | Shipped Studio"}
            className="object-contain max-h-[200px] md:max-h-[350px] 2xl:max-h-[400px] w-auto mb-5 md:mb-0"
          />
        </FadeInWrapper>
      </div>

      {/* Text Block */}
      <div className="z-10 w-full lg:w-2/3 text-left">
        <FadeInWrapper direction="right">
          <h2 className="text-4xl lg:text-[60px] 2xl:text-[80px] mb-2 leading-none font-black uppercase text-black">
            {heading || "READY TO UNLOCK WHAT'S WAITING BELOW DECK?"}
          </h2>
        </FadeInWrapper>
        <FadeInWrapper direction="up" delay={0.2}>
          <div>
            <p className="text-2xl mb-4">
              {paragraph1 ||
                "Whether it's a website, a campaign, or one of our own handcrafted tools — we pour value into every layer."}
            </p>
            <p className="text-2xl mb-4">
              {paragraph2 || "Useful. Scalable. Built to last."}
            </p>
            <p className="text-2xl mb-8">
              {paragraph3 ||
                "Drop anchor with us and let's see what we can build together."}
            </p>
            <a
              href={buttonLink || "/contact"}
              className="inline-block border border-black text-black text-xl font-semibold px-6 py-3 rounded-md transition duration-300 hover:bg-black hover:text-white"
            >
              {buttonText || "Get in touch"}
            </a>
          </div>
        </FadeInWrapper>
      </div>
    </section>
  );
};

export default CallToAction;
