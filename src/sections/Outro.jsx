/**
 * Outro section animation
 * - Reveals the final message at the end of the scroll experience
 * - Fades out previous content and fades in the outro message
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";

const Outro = () => {
  useGSAP(() => {
    // Set initial state for the outro message:
    // Push it far upward (-100vh) and hide it until scroll animation begins
    gsap.set(".final-message", { marginTop: "-100vh", opacity: 0 });

    // Create a scroll-controlled timeline for the final message reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".final-message", // The outro message triggers the scroll animation
        start: "top 30%", // Begin when top of section reaches 30% of viewport height
        end: "top 10%", // End the scroll animation as it reaches 10% of viewport height
        scrub: true // Smoothly sync the animations to scroll position
      }
    });

    // Fade out the content from the previous section as user scrolls down
    tl.to(".final-content", {
      opacity: 0, // Gradually hide previous video/content
      duration: 1, // Scroll-based duration
      ease: "power1.inOut" // Soft easing for smoother fade
    });

    // Fade in the final message after the previous content fades out
    tl.to(".final-message", {
      opacity: 1, // Make outro message fully visible
      duration: 1, // Scroll-based duration
      ease: "power1.inOut" // Smooth visual transition
    });
  });

  return (
    <section className="final-message">
      <div className="h-full col-center gap-10">
        <img src="/images/logo.webp" alt="logo" className="md:w-72 w-52" />

        <div>
          <h3 className="gradient-title">
            Coming <br /> May 26th <br /> 2026
          </h3>
        </div>

        <div className="flex-center gap-10">
          <img src="/images/ps-logo.svg" alt="Playstation logo" className="md:w-32 w-20" />
          <img src="/images/x-logo.svg" alt="Xbox logo" className="md:w-52 w-40" />
        </div>
      </div>
    </section>
  );
};

export default Outro;
