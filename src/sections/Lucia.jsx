/**
 * This component represents the main “Lucia Life” section and uses GSAP with
 * ScrollTrigger to animate two key effects as the user scrolls:
 *
 * 1. When the Lucia section begins entering the viewport, the previous video
 *    (`.second-vd`) fades out smoothly.
 *
 * 2. The group of images inside `.img-box` moves upward using a parallax-style
 *    animation to create depth and motion as the user scrolls.
 *
 * Both animations are synchronized with scroll position using scrubbed
 * ScrollTrigger timelines, creating a natural and dynamic storytelling flow
 * between sections of the landing page.
 */

import gsap from "gsap/all";
import { useGSAP } from "@gsap/react";

const Lucia = () => {
  useGSAP(() => {
    // Start the Lucia section slightly higher on the page
    gsap.set(".lucia-life", { marginTop: "-80vh" });

    //
    // FADE OUT SECOND VIDEO AS LUCIA SECTION ENTERS
    //
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".lucia-life", // Begin animation when this section enters viewport
          start: "top 80%", // Start fade-out when top reaches 80% down the viewport
          end: "10% center", // End when top reaches 10% above center
          scrub: 2 // Smoothly tie animation progress to scroll
        }
      })
      .to(".second-vd", {
        opacity: 0, // Gradually make the previous video fully transparent
        duration: 1, // Duration of the fade-out animation
        ease: "power1.inOut" // Smooth acceleration and deceleration for natural motion
      });

    //
    // PARALLAX IMAGE MOVEMENT FOR LUCIA IMAGE SET
    //
    gsap.to(
      ".lucia-life .img-box",
      {
        scrollTrigger: {
          trigger: ".lucia-life", // Activate when Lucia section is in view
          start: "top center", // Start parallax when top hits center
          end: "80% center", // End later in the scroll journey
          scrub: 2 // Motion follows scroll position
        },
        y: -200, // Move the image group upward to create parallax depth
        duration: 1, // Duration used in scrubbed animations for smoothing
        ease: "power1.inOut" // Use a smooth ease to avoid sharp jumps in motion
      },
      "<"
    );
  });

  return (
    <section className="lucia-life">
      <div className="flex flex-col gap-5 items-end img-box lg:1/2 ps-10 mt-96">
        <div className="lucia-1">
          <img src="/images/lucia-1.webp" alt="First image of Lucia" />
        </div>
        <div className="lucia-3">
          <img src="/images/lucia-3.webp" alt="Third image of Lucia" />
        </div>
      </div>

      <div className="lg:w-1/2 lucia-life-content">
        <div className="max-w-xl lg:ps-32 ps-10">
          <h1>Lucia Caminos</h1>
          <h2>Lucia's father taught her to fight as soon as she could walk.</h2>
          <p>Life has been coming at her swinging ever since. Fighting for her family landed her in the Leonida Penitentiary. Sheer luck got her out. Lucia's learned her lesson — only smart moves from here.</p>
        </div>

        <div className="lucia-2">
          <img src="/images/lucia-2.webp" alt="Second image of Lucia" />
        </div>

        <p className="max-w-xl lg:ps-32 ps-10">More than anything, Lucia wants the good life her mom has dreamed of since their days in Liberty City — but instead of half-baked fantasies, Lucia is prepared to take matters into her own hands.</p>
      </div>
    </section>
  );
};

export default Lucia;
