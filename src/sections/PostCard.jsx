/**
 * PostCard component
 * Animates the video by scrubbing through its entire duration
 * as the user scrolls through the ".post-card" section.
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { useRef } from "react";

const PostCard = () => {
  const videoRef = useRef(null); // Reference to the <video> element for controlling playback

  useGSAP(() => {
    // Create a GSAP timeline linked to scroll position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".post-card", // Element that activates the animation
        start: "top center", // Animation begins when top of section reaches center of viewport
        end: "bottom center", // Animation ends when bottom of section reaches center of viewport
        scrub: true // Smoothly ties the timeline to scrolling
      }
    });

    // When video metadata loads, GSAP can safely access video duration
    videoRef.current.onloadedmetadata = () => {
      tl.to(
        videoRef.current, // Animate the video element itself
        {
          currentTime: videoRef.current.duration, // Scrub video from start → end
          duration: 3, // Animation duration (relative to scrollTrigger scrub)
          ease: "power1.inOut" // Smooth easing for forward/back scroll
        },
        "<" // Align this animation to start at the same time as previous (if any)
      );
    };
  });

  return (
    <section className="post-card">
      {/* Decorative animated gradient background */}
      <div className="animated-gradient-bg" />

      <div className="post-card-wrapper group hover:rotate-1 hover:-[1.02] transition duration-700">
        {/* Overlay graphic on top of the video */}
        <img src="/images/overlay.webp" alt="overlay" />

        {/* Video to be scrubbed via scroll */}
        <video ref={videoRef} muted playsInline autoPlay preload="auto" src="/videos/postcard-vd.mp4" />

        {/* Styled button with hover effects */}
        <button className="group-hover:bg-yellow transation duration-700">Explore Leonida Keys</button>
      </div>
    </section>
  );
};

export default PostCard;
