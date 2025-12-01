/**
 * This component controls the transition from the Hero section into the first
 * video section of the landing page. It uses GSAP and ScrollTrigger to create
 * a scroll-driven reveal animation:
 *
 * - The video section starts far above the viewport and invisible.
 * - As the user scrolls, the Hero section fades out.
 * - The video section fades in and becomes pinned while animating.
 * - Once the video's metadata is loaded, GSAP animates the video's playback
 *   by tweening its `currentTime` from 0 to the full video duration.
 *
 * The entire animation is tied to scroll position using a GSAP timeline,
 * creating a smooth transition from static content to video playback.
 */

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const FirstVideo = () => {
  // Reference to the <video> element so GSAP can manipulate playback time
  const videoRef = useRef(null);

  useGSAP(() => {
    // Set starting position & opacity so video wrapper begins off-screen and hidden
    gsap.set(".first-vd-wrapper", { marginTop: "-150vh", opacity: 0 });

    // Create scroll-controlled timeline for video reveal animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".first-vd-wrapper", // Animation starts when this wrapper enters
        start: "top top", // Start animating when wrapper top hits viewport top
        end: "+=200% top", // Extend animation over 200% scroll distance
        scrub: true, // Sync animation to scroll position
        pin: true // Keep section fixed while animating
      }
    });

    // Fade out the Hero section during scroll
    tl.to(".hero-section", { delay: 0.5, opacity: 0, ease: "power1.inOut" });

    // Fade in the video wrapper after Hero fades out
    tl.to(".first-vd-wrapper", {
      opacity: 1,
      duration: 2,
      ease: "power1.inOut"
    });

    // When video metadata is ready, animate playback from start → end
    videoRef.current.onloadedmetadata = () => {
      tl.to(
        videoRef.current,
        {
          currentTime: videoRef.current.duration, // Tween video playback to full duration
          duration: 3, // Playback tween duration
          ease: "power1.inOut"
        },
        "<" // Sync with previous timeline position
      );
    };
  }, []);

  return (
    <section className="first-vd-wrapper">
      <div className="h-dvh">
        <video ref={videoRef} muted playsInline preload="auto" src="/videos/output1.mp4" className="first-vd" />
      </div>
    </section>
  );
};

export default FirstVideo;
