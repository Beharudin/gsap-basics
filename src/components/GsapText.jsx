import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapText = () => {
  useGSAP(() => {
    gsap.to("h1", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    });

    gsap.fromTo(
      "p",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        ease: "power1.inOut",
        delay: 0.7,
        stagger: 0.2,
      },
    );
  }, []);

  return (
    <div className="mt-10">
      <h1 className="text-3xl font-bold translate-y-10 opacity-0">
        Hello, GSAP!
      </h1>
      <p className="text-lg text-gray-600 pt-5">
        This is a simple text animation using GSAP. Lorem ipsum dolor sit amet
        consectetur adipisicing elit. Enim molestias sed ipsum provident earum
        vero, ducimus repellat corrupti dicta quam veritatis numquam nulla odio
        fugit? Consectetur veritatis deserunt saepe iste! <br />
        <br />
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugiat beatae
        ut incidunt nulla quasi! Ad mollitia asperiores officiis voluptatum
        labore cumque quam voluptates facere fuga vel ex aut, ratione provident.
        <br />
        <br />
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur
        voluptatum cumque, nam sunt rem reiciendis vero ducimus culpa officiis
        delectus libero harum laborum asperiores nulla eos qui voluptatem
        molestias exercitationem!
      </p>
    </div>
  );
};

export default GsapText;
