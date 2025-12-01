/**
 * This component handles the scroll-controlled reveal of the second video
 * (associated with the "Lucia" section). It uses GSAP + ScrollTrigger to:
 *
 * 1. Start the Lucia section off-screen and fully transparent.
 * 2. Fade the Lucia section in as the user scrolls into it.
 * 3. Pin the section while the scroll-triggered timeline plays.
 * 4. Once the video metadata loads, animate the video playback by tweening
 *    its `currentTime` from 0 → full duration over a GSAP-controlled timeline.
 *
 * The animation is tied to scroll position (via `scrub`), creating a dynamic,
 * user-driven reveal and video playback experience.
 */

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const SecondVideo = () => {
  // Reference to the <video> element so GSAP can animate its playback
  const videoRef = useRef();

  useGSAP(() => {
    // Start the Lucia section lower on the page and hidden
    gsap.set(".lucia", { marginTop: "-60vh", opacity: 0 });

    // Create a scroll-controlled timeline for fading in and playing video
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".lucia", // Start animation when this section enters the scroll area
        start: "top top", // Trigger when top of section hits top of viewport
        end: "bottom top", // End when bottom reaches top of viewport
        scrub: 2, // Smoothly synchronize animation to scroll position
        pin: true // Keep the section fixed while the animation runs
      }
    });

    // Fade in the Lucia section as scrolling begins
    tl.to(".lucia", {
      opacity: 1,
      duration: 1,
      ease: "power1.inOut"
    });

    //
    // When video metadata is ready, animate its playback
    //
    videoRef.current.onloadedmetadata = () => {
      tl.to(
        videoRef.current,
        {
          currentTime: videoRef.current.duration, // Play video by tweening currentTime
          duration: 3, // Length of the playback animation
          ease: "power1.inOut"
        },
        "<" // Sync with timeline position so playback begins immediately after fade-in
      );
    };
  });

  return (
    <section className="lucia">
      <div className="h-dvh">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src="/videos/output2.mp4"
          className="size-full object-cover second-vd"
          style={{
            objectPosition: "15% 0%" // Adjusts visible region of the video frame
          }}
        />
      </div>
    </section>
  );
};

export default SecondVideo;
