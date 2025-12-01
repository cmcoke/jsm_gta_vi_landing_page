/**
 * This component displays the "Jason" character section and uses GSAP +
 * ScrollTrigger to create two scroll-driven animations:
 *
 * 1. When the Jason section starts entering the viewport, the previous video
 *    (`.first-vd`) smoothly fades out.
 *
 * 2. As the user continues scrolling, the image group inside `.img-box`
 *    gradually moves upward (parallax-style motion), creating depth.
 *
 * The animations are tied to scroll position via scrubbed timelines,
 * making the movement feel smooth and user-controlled.
 */

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Jason = () => {
  useGSAP(() => {
    // Set initial vertical offset for the Jason section so it starts lower on the page
    gsap.set(".jason", { marginTop: "-80vh" });

    //
    // FADE OUT FIRST VIDEO ON SCROLL
    //
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".jason", // Animation begins when the Jason section scrolls into view
          start: "top 90%", // Start fade-out when section top hits 90% of viewport height
          end: "10% center", // End when section top reaches 10% of viewport height
          scrub: 2 // Smoothly link animation progress to scroll
        }
      })
      // Fade out the element with class `.first-vd` (the video)
      .to(".first-vd", { opacity: 0, duration: 1, ease: "power1.inOut" });

    //
    // PARALLAX MOTION FOR JASON IMAGE GROUP
    //
    gsap.to(
      ".jason .img-box",
      {
        scrollTrigger: {
          trigger: ".jason", // Begin when the Jason section is the active scroll area
          start: "top center", // Start moving images when section top reaches middle of viewport
          end: "80% center", // End when section scrolls further down
          scrub: 2 // Scroll-motion synchronized to scrolling
        },
        y: -300, // Move image group upward for parallax effect
        duration: 1,
        ease: "power1.inOut"
      },
      "<" // Align with previous scroll start timing
    );
  });

  return (
    <section className="jason">
      <div className="max-w-lg jason-content">
        <h1>Jason Duval</h1>
        <h2>Jason wants an easy life, but things just keep getting harder.</h2>
        <p>Jason grew up around grifters and crooks. After a stint in the Army trying to shake off his troubled teens, he found himself in the Keys doing what he knows best, working for local drug runners. It might be time to try something new.</p>

        <div className="jason-2">
          <img src="/images/jason-2.webp" alt="Second image of Jason" />
        </div>
      </div>

      <div className="space-y-5 mt-96 img-box">
        <div className="jason-1">
          <img src="/images/jason-1.webp" alt="First image of Jason" />
        </div>
        <div className="jason-3">
          <img src="/images/jason-3.webp" alt="Third image of Jason" />
        </div>
      </div>
    </section>
  );
};
export default Jason;
