/**
 * Final section animation
 * - Pins the section while scrolling
 * - Fades/scales in content
 * - Scrubs through the video's entire duration as user scrolls
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { useRef } from "react";

const Final = () => {
  const videoRef = useRef(null); // Reference to the <video> element for animation control

  useGSAP(() => {
    // Set initial state: hide content before any scroll animation begins
    gsap.set(".final-content", { opacity: 0 });

    // First timeline handles pinning the entire section during scroll
    gsap.timeline({
      scrollTrigger: {
        trigger: ".final", // Element that activates the pinned section
        start: "top top", // Pin starts when top of section hits top of viewport
        end: "90% top", // Pin ends when 90% of section has scrolled past the top
        scrub: true, // Tie animation progress directly to scroll position
        pin: true // Keep section fixed while scrolling through it
      }
    });

    // Second timeline controls fade-in and video scrubbing animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".final", // Same section used as animation trigger
        start: "top 80%", // Begin animation when top reaches 80% of viewport height
        end: "90% top", // End when same scroll position as pinned timeline
        scrub: true // Smooth linking to scroll movement
      }
    });

    // Fade + scale content into view while scrolling
    tl.to(".final-content", {
      opacity: 1, // Fade in content
      duration: 1, // Duration relative to scroll distance
      scale: 1, // Scale to full size (if initial scale < 1 in CSS)
      ease: "power1.inOut" // Soft easing effect
    });

    // Once video metadata is loaded, animate its playback using scroll
    videoRef.current.onloadedmetadata = () => {
      tl.to(
        videoRef.current, // Animate the video element
        {
          currentTime: videoRef.current.duration, // Scrub video from start → end
          duration: 3, // Animation duration relative to scroll
          ease: "power1.inOut" // Smooth forward/back scrubbing
        },
        "<" // Sync with the fade-in animation
      );
    };
  });

  return (
    <section className="final">
      <div className="final-content size-full">
        <video ref={videoRef} muted playsInline preload="auto" src="/videos/output3.mp4" className="size-full object-cover" />
      </div>
    </section>
  );
};

export default Final;
