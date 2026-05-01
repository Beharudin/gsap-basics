import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

const GsapTimeline = () => {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const [play, setPlay] = useState(true);

  // const timeline = gsap.timeline({
  // timelineRef.current = gsap.timeline({
  //   repeat: -1,
  //   yoyo: true,
  //   repeatDelay: 1,
  // });

  useGSAP(() => {
    const t1 = gsap.timeline({
      repeat: -1,
      yoyo: true,
      repeatDelay: 1,
    });

    timelineRef.current = t1;

    // timeline.to("#blue-box", {
    timelineRef.current.to("#blue-box", {
      x: 250,
      rotation: 360,
      duration: 2,
      borderRadius: "100%",
      ease: "back.inOut",
    });

    // timeline.to("#blue-box", {
    timelineRef.current.to("#blue-box", {
      y: 250,
      rotation: 360,
      duration: 2,
      scale: 2,
      borderRadius: "100%",
      ease: "back.inOut",
    });

    // timeline.to("#blue-box", {
    timelineRef.current.to("#blue-box", {
      x: 500,
      rotation: 360,
      scale: 1,
      duration: 2,
      borderRadius: "8px",
      ease: "back.inOut",
    });
  }, []);

  const togglePlay = () => {
    // if (timeline.paused()) {
    //   timeline.play();
    //   setPlay(true);
    // } else {
    //   timeline.pause();
    //   setPlay(false);
    // }
    if (timelineRef.current.paused()) {
      timelineRef.current.play();
      setPlay(true);
    } else {
      timelineRef.current.pause();
      setPlay(false);
    }
  };

  return (
    <div className="mt-10" ref={containerRef}>
      <button
        onClick={togglePlay}
        className="bg-blue-500 text-white px-4 py-2 w-20 ml-20 mb-20 rounded-full hover:bg-blue-600 transition-colors duration-300 hover:cursor-pointer"
      >
        {play ? "Pause" : "Play"}
      </button>
      <div id="blue-box" className="w-30 h-30 bg-blue-500 rounded-lg" />
    </div>
  );
};

export default GsapTimeline;
