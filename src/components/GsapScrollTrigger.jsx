import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const boxes = gsap.utils.toArray(containerRef.current.children);

      boxes.forEach((box) => {
        gsap.to(box, {
          x: 250 * (boxes.indexOf(box) + 1),
          rotation: 360,
          borderRadius: "100%",
          scale: 1.5,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: box,
            start: "bottom bottom",
            end: "top 20%",
            scrub: true,
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <div>
      <div className="h-screen text-2xl font-bold">Scroll Down</div>
      <div className="mt-10 h-screen" ref={containerRef}>
        <div id="scroll-pink" className="w-30 h-30 bg-pink-500 rounded-lg" />
        <div
          id="scroll-orange"
          className="w-30 h-30 bg-orange-500 rounded-lg"
        />
      </div>
    </div>
  );
};

export default GsapScrollTrigger;
