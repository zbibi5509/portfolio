import { FaCode } from "react-icons/fa";
import { useEffect } from "react";

const HeroSection = () => {

  useEffect(() => {

    const heroLeft = document.querySelector(".hero-left");
    const heroRight = document.querySelector(".hero-right");

    const handleScroll = () => {

      if (!heroLeft || !heroRight) return;

      const position = heroLeft.getBoundingClientRect().top;

      if (position < window.innerHeight - 100) {
        heroLeft.classList.add("show");
        heroRight.classList.add("show");
      }

    };

    window.addEventListener("scroll", handleScroll);

    // Page load par bhi check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);


  return (
    <section
      id="home"
      className="
        min-h-[calc(100vh-82px)]
        bg-[#F5F1EA]
        overflow-hidden
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          min-h-[calc(100vh-82px)]
          w-full
          px-5
          sm:px-6
          md:px-8
          lg:px-12
          py-12
          sm:py-14
          md:py-16
          lg:py-20
          flex
          items-center
        "
      >

        <div
          className="
            w-full
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-14
            sm:gap-16
            md:gap-20
            lg:gap-16
            items-center
          "
        >

          {/* ================= LEFT ================= */}

          <div
            className="
              hero-left
              text-center
              lg:text-left
              order-1
            "
          >

            <p
              className="
                text-[#A98788]
                text-xs
                sm:text-sm
                tracking-[3px]
                sm:tracking-[4px]
                uppercase
              "
            >
              My Creative Space
            </p>


            <h1
              className="
                mt-4
                sm:mt-5

                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-[64px]
                xl:text-[76px]

                leading-[1.08]

                font-semibold
                text-[#403735]
              "
            >
              I create

              <br />

              <span className="text-[#8B6F68] pr-2 sm:pr-4">
                beautiful
              </span>

              digital

              <br />

              experiences.
            </h1>


            <p
              className="
                mt-6
                sm:mt-7

                max-w-xl
                mx-auto
                lg:mx-0

                text-[#5C514D]

                text-base
                sm:text-lg

                leading-7
                sm:leading-8
              "
            >
              I build clean, modern and responsive websites
              that combine thoughtful design with smooth
              user experiences.
            </p>


            {/* ================= BUTTONS ================= */}

            <div
              className="
                mt-8
                sm:mt-9

                flex
                flex-wrap
                justify-center
                lg:justify-start

                gap-3
                sm:gap-4
              "
            >

              <a
                href="#projects"
                className="
                  px-6
                  sm:px-7
                  py-3
                  sm:py-3.5

                  rounded-full

                  bg-[#8B6F68]
                  text-white

                  text-sm
                  font-medium

                  shadow-sm

                  transition-all
                  duration-300

                  hover:bg-[#A98788]
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                View My Work
              </a>


              <a
                href="#contact"
                className="
                  px-6
                  sm:px-7
                  py-3
                  sm:py-3.5

                  rounded-full

                  border
                  border-[#B8A99A]

                  text-[#5C514D]

                  text-sm
                  font-medium

                  transition-all
                  duration-300

                  hover:bg-[#DED7CC]
                  hover:-translate-y-1
                "
              >
                Contact Me
              </a>

            </div>

          </div>


          {/* ================= RIGHT ================= */}

          <div
            className="
              hero-right
              flex
              justify-center
              lg:justify-end
              order-2
            "
          >

            <div
              className="
                relative

                w-[250px]
                h-[320px]

                sm:w-[290px]
                sm:h-[370px]

                md:w-[340px]
                md:h-[430px]

                lg:w-[360px]
                lg:h-[450px]

                xl:w-[390px]
                xl:h-[480px]
              "
            >

              {/* ================= BACK SHAPE ================= */}

              <div
                className="
                  absolute
                  inset-0

                  rounded-t-[160px]
                  sm:rounded-t-[180px]

                  rounded-b-[30px]

                  bg-[#DED7CC]

                  rotate-6

                  transition-transform
                  duration-700

                  hover:rotate-3
                "
              ></div>


              {/* ================= MAIN CARD ================= */}

              <div
                className="
                  absolute
                  inset-0

                  rounded-t-[160px]
                  sm:rounded-t-[180px]

                  rounded-b-[30px]

                  bg-[#B8A99A]

                  flex
                  items-center
                  justify-center

                  shadow-xl

                  transition-all
                  duration-700

                  hover:-translate-y-2
                  hover:shadow-2xl
                "
              >

                <div className="text-center px-4">

                  {/* CODE ICON */}

                  <div
                    className="
                      w-20
                      h-20

                      sm:w-24
                      sm:h-24

                      md:w-28
                      md:h-28

                      mx-auto

                      rounded-full

                      bg-[#F5F1EA]

                      flex
                      items-center
                      justify-center

                      text-[#8B6F68]

                      text-2xl
                      sm:text-3xl
                      md:text-4xl

                      font-light

                      mb-5
                      sm:mb-7

                      transition-transform
                      duration-500

                      hover:scale-110
                    "
                  >
                    <FaCode />
                  </div>


                  <h2
                    className="
                      text-xl
                      sm:text-2xl
                      md:text-3xl

                      font-semibold

                      text-[#403735]
                    "
                  >
                    Frontend
                  </h2>


                  <p
                    className="
                      mt-2
                      text-sm
                      sm:text-base

                      text-[#5C514D]
                    "
                  >
                    Developer
                  </p>

                </div>

              </div>


              {/* ================= SKILLS ================= */}

              <div
                className="
                  absolute

                  -bottom-5

                  left-1/2
                  -translate-x-1/2

                  lg:left-auto
                  lg:translate-x-0
                  lg:-left-8

                  xl:-left-10

                  px-3
                  sm:px-4
                  md:px-5

                  py-2.5
                  sm:py-3

                  bg-[#F5F1EA]

                  border
                  border-[#DED7CC]

                  rounded-2xl

                  shadow-lg

                  text-[10px]
                  sm:text-xs
                  md:text-sm

                  text-[#5C514D]

                  whitespace-nowrap
                "
              >
                HTML • CSS • Tailwind • React • JS
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default HeroSection;