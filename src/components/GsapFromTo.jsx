import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const GsapFromTo = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      "#green-box",
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%",
      },
      {
        x: 300,
        repeat: -1,
        yoyo: true,
        duration: 2,
        rotation: 360,
        borderRadius: "100%",
        ease: "bounce.out",
      },
    );
  }, []);

  return (
    <div className="mt-10" ref={containerRef}>
      <div id="green-box" className="w-30 h-30 bg-green-500 rounded-lg" />
    </div>
  );
};

export default GsapFromTo;
