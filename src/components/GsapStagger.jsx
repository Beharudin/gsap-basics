import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const GsapStagger = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.to(".stagger-box", {
      y: 250,
      repeat: -1,
      yoyo: true,
      duration: 2,
      rotation: 360,
      borderRadius: "100%",
      ease: "power1.inOut",
      // stagger: 0.5
      stagger: {
        amount: 1.5,
        // grid: [2, 7],
        grid: "auto",
        from: "center",
        axis: "x",
        ease: "circ.inOut",
      },
    });
  }, []);

  return (
    <div className="mt-10" ref={containerRef}>
      <div className="mt-10 flex gap-5">
        <div className="w-30 h-30 bg-blue-200 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-300 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-400 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-500 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-600 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-700 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-800 rounded-lg stagger-box" />
      </div>
      <div className="mt-60 flex gap-5">
        <div className="w-30 h-30 bg-blue-200 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-300 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-400 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-500 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-600 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-700 rounded-lg stagger-box" />
        <div className="w-30 h-30 bg-blue-800 rounded-lg stagger-box" />
      </div>
    </div>
  );
};

export default GsapStagger;
