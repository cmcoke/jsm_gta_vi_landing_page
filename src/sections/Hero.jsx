/**
 * This component renders the main "Hero" section of a landing page and applies
 * several GSAP-powered animations. It uses responsive mask settings from
 * `useMaskSettings()` to control how a radial mask transitions during scroll.
 *
 * The animation sequence includes:
 * - Initial GSAP setup of mask positions and sizes
 * - Elements fading out and scaling as the user scrolls
 * - A large masked logo reveal synced with ScrollTrigger
 * - A temporary overlay logo that fades in then disappears
 * - A radial mask reveal for the entrance message
 *
 * The entire scroll-based animation is wrapped inside a GSAP timeline
 * controlled by ScrollTrigger, which pins the section and syncs animation
 * progress to scroll position.
 */

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useMaskSettings } from "../../constants";
import ComingSoon from "./ComingSoon";

const Hero = () => {
  // Pull in responsive mask starting & ending values from custom hook
  const { initialMaskPos, initialMaskSize, maskSize } = useMaskSettings();

  // Run GSAP animations when component mounts
  useGSAP(() => {
    // Set initial mask position & size based on device type
    gsap.set(".mask-wrapper", {
      maskPosition: initialMaskPos,
      maskSize: initialMaskSize
    });

    // Set initial hidden state for the large logo
    gsap.set(".mask-logo", { marginTop: "-100vh", opacity: 0 });

    // Set initial position for the entrance message before animation
    gsap.set(".entrance-message", { marginTop: "0vh" });

    // Create GSAP timeline controlled by scroll position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section", // Element that triggers the animation
        start: "top top", // Start when top of section hits top of viewport
        scrub: 2.5, // Smoothly sync animation with scroll
        end: "+=200%", // Length of scroll-based animation
        pin: true // Keep section fixed while animation runs
      }
    });

    // Fade out elements with `.fade-out`
    tl.to(".fade-out", { opacity: 0, ease: "power1.inOut" })

      // Scale element(s) with `.scale-out` back to normal size
      .to(".scale-out", { scale: 1, ease: "power1.inOut" })

      // Animate mask shrinking to its final size (overlaps previous animation)
      .to(".mask-wrapper", { maskSize, ease: "power1.inOut" }, "<")

      // Fade out the mask wrapper entirely
      .to(".mask-wrapper", { opacity: 0 })

      // Fade in temporary overlay logo, then fade it out when done
      .to(
        ".overlay-logo",
        {
          opacity: 1,
          onComplete: () => {
            // Secondary fade-out animation once overlay has appeared
            gsap.to(".overlay-logo", { opacity: 0 });
          }
        },
        "<" // Sync with previous step
      )

      // Reveal entrance message using a radial mask animation
      .to(
        ".entrance-message",
        {
          duration: 1,
          ease: "power1.inOut",
          maskImage: "radial-gradient(circle at 50% 0vh, black 50%, transparent 100%)"
        },
        "<" // Sync with previous step
      );
  });

  return (
    <section className="hero-section">
      <div className="size-full mask-wrapper">
        <img src="/images/hero-bg.webp" alt="background" className="scale-out" />
        <img src="/images/hero-text.webp" alt="hero-logo" className="title-logo fade-out" />
        <img src="/images/watch-trailer.png" alt="trailer" className="trailer-logo fade-out" />
        <div className="play-img fade-out">
          <img src="/images/play.png" alt="play" className="w-7 ml-1" />
        </div>
      </div>

      <div>
        <img src="/images/big-hero-text.svg" alt="logo" className="size-full object-cover mask-logo" />
      </div>

      <div className="fake-logo-wrapper">
        <img src="/images/big-hero-text.svg" className="overlay-logo" />
      </div>

      <ComingSoon />
    </section>
  );
};

export default Hero;
