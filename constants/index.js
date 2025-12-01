/**
 * This file provides a custom React hook (useMaskSettings) that returns
 * responsive masking values for a GSAP animation.
 * It uses react-responsive to detect whether the user is on mobile,
 * tablet, or desktop, and then returns different initial and final
 * mask positions/sizes based on the device type.
 * These values are later used in animations to create a smooth masked reveal effect.
 */

import { useMediaQuery } from "react-responsive";

export const useMaskSettings = () => {
  // Detects if the device viewport width is 768px or smaller (mobile)
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Detects if the viewport width is between 769px and 1024px (tablet)
  const isTablet = useMediaQuery({ minWidth: 769, maxWidth: 1024 });

  // If viewing on a mobile device, return mask settings optimized for mobile screens
  if (isMobile) {
    return {
      // Starting mask position (far above the screen for dramatic entrance)
      initialMaskPos: "50% -1500vh",

      // Starting mask size (extremely large so the mask fully covers the screen)
      initialMaskSize: "3100% 3100%",

      // Final mask position after animation completes
      maskPos: "50% 7vh",

      // Final mask size after animation completes
      maskSize: "50% 50%"
    };
  }

  // If viewing on a tablet device, return mask settings optimized for tablet screens
  if (isTablet) {
    return {
      // Starting mask position (slightly higher displacement for tablets)
      initialMaskPos: "50% -1700vh",

      // Starting mask size (very large for smooth reveal)
      initialMaskSize: "3500% 3500%",

      // Final mask position suited for tablet layout spacing
      maskPos: "50% 17vh",

      // Final mask size suited for tablet proportions
      maskSize: "30% 30%"
    };
  }

  // Default mask settings for desktop or larger screens
  return {
    // Starting mask position
    initialMaskPos: "50% 22%",

    // Starting mask size (still large but adjusted for desktop)
    initialMaskSize: "3500% 3500%",

    // Final mask position
    maskPos: "50% 22%",

    // Final mask size for desktop scaling
    maskSize: "20% 20%"
  };
};
