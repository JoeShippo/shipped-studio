import React from "react";
import FadeInWrapper from "./FadeInWrapper";

function ProjectCard({
  title,
  subheading,
  tech = [],
  description = [],
  ctaText,
  ctaHref,
  imageSrc,
  imageAlt = "Project image",
  flip = false,
}) {
  const sectionBase =
    "white px-6 py-16 lg:py-24 lg:px-32 md:min-h-[80vh] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between";
 
const sectionClass = flip
  ? `${sectionBase} lg:flex-row-reverse bg-gray-100` // light grey for flipped
  : `${sectionBase} bg-white`; // white for normal

  const imgDirection = flip ? "right" : "left";
  const textDirection = flip ? "left" : "right";

  // 👇 This keeps the image hugged to the outer edge on large screens
  const imageWrapClass = `relative hidden md:w-full lg:w-1/3 z-0 md:flex justify-center ${
    flip ? "lg:justify-end" : "lg:justify-start"
  } min-w-0`;

  return (
    <section className={sectionClass}>
      {/* Image Block */}
      <div className={imageWrapClass}>
        <FadeInWrapper direction={imgDirection}>
          <img
            src={imageSrc}
            alt={imageAlt}
            className="object-contain max-h-[500px] lg:max-h-[700px] w-auto"
            loading="lazy"
          />
        </FadeInWrapper>
      </div>

      {/* Text Block */}
      <div className="z-10 w-full lg:w-3/5 text-left">
        <FadeInWrapper direction={textDirection}>
          {subheading && (
            <p className="badge badge-xl badge-accent badge-soft mb-4 uppercase">{subheading}</p>
          )}
          <h2 className="text-4xl lg:text-[40px] 2xl:text-[60px] mb-2 leading-none font-black uppercase text-black">
            {title}
          </h2>
        </FadeInWrapper>

        {tech?.length > 0 && (
          <FadeInWrapper direction="up" delay={0.1}>
            <div className="flex flex-wrap gap-2 mb-2">
              {tech.map((t) => (
                <p key={t} className="badge badge-xl mb-2">
                  {t}
                </p>
              ))}
            </div>
          </FadeInWrapper>
        )}

        {description?.length > 0 && (
          <FadeInWrapper direction="up" delay={0.2}>
            <div>
              {description.map((para, i) => (
                <p key={i} className={`text-2xl ${i < description.length - 1 ? "mb-4" : ""}`}>
                  {para}
                </p>
              ))}
            </div>
          </FadeInWrapper>
        )}

        {ctaHref && (
          <FadeInWrapper direction="up" delay={0.2}>
            <div className="mt-8">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                {ctaText || "Visit Project"}
              </a>
            </div>
          </FadeInWrapper>
        )}
      </div>
    </section>
  );
}

export default ProjectCard;
