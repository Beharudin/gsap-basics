import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const GsapTo = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.to("#blue-box", {
      x: 300,
      repeat: -1,
      yoyo: true,
      duration: 2,
      rotation: 360,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="mt-10" ref={containerRef}>
      <div id="blue-box" className="w-30 h-30 bg-blue-500 rounded-lg" />
    </div>
  );
};

export default GsapTo;
