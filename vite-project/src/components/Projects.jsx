import hotelImg from "../assets/Screenshot_2-8-2026_42050_127.0.0.1.jpeg";
import coffeeImg from "../assets/coffee pic.png";
import travelImg from "../assets/Screenshot_9-7-2026_2519_127.0.0.1.jpeg";
import junkFoodImg from "../assets/Screenshot_25-6-2026_53413_127.0.0.1.jpeg";

import { useEffect } from "react";

const Projects = () => {

  useEffect(() => {
    const section = document.querySelector("#projects");

    if (!section) return;

    const handleScroll = () => {
      const position = section.getBoundingClientRect().top;

      if (position < window.innerHeight - 100) {
        section.classList.add("show");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="projects"
      className="
        projects-section
        min-h-screen
        bg-[#F5F1EA]
        py-16
        sm:py-20
        md:py-24
        overflow-hidden
      "
    >

      <div
        className="
          max-w-6xl
          mx-auto
          px-5
          sm:px-6
          md:px-8
          w-full
        "
      >

        {/* ================= HEADING ================= */}

        <div
          className="
            projects-heading
            text-center
            mb-12
            sm:mb-14
            md:mb-16
          "
        >

          <p
            className="
              text-xs
              sm:text-sm
              tracking-[3px]
              sm:tracking-[4px]
              uppercase
              text-[#8A8175]
              mb-2
              sm:mb-3
            "
          >
            My Projects
          </p>

          <h2
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-semibold
              text-[#403735]
            "
          >
            Featured Projects
          </h2>

          <p
            className="
              text-sm
              sm:text-base
              text-[#6B716C]
              mt-4
              max-w-xl
              mx-auto
              leading-7
            "
          >
            A selection of projects built to strengthen my frontend skills,
            explore modern web design, and create responsive digital experiences.
          </p>

        </div>


        {/* ================= PROJECT GRID ================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-12
            sm:gap-14
            md:gap-10
            lg:gap-12
          "
        >


          {/* ================= HOTEL ================= */}

          <div className="project-card min-w-0">

            <div
              className="
                w-full
                bg-[#E8E1D8]
                rounded-xl
                overflow-hidden
                mb-5
                sm:mb-6
              "
            >

              <img
                src={hotelImg}
                alt="Hotel Booking Website"
                className="
                  block
                  w-full
                  h-auto
                  rounded-xl
                  transition-transform
                  duration-500
                  hover:scale-[1.02]
                "
              />

            </div>


            <p
              className="
                text-xs
                sm:text-sm
                text-[#A98788]
                tracking-wide
                mb-2
              "
            >
              01 · Website
            </p>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mb-2
                sm:mb-3
              "
            >
              Hotel Booking Website
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
                mb-4
                sm:mb-5
              "
            >
              A responsive hotel booking interface designed to make exploring
              hotels and discovering booking options simple, intuitive, and
              user-friendly.
            </p>

            <div className="flex gap-2 flex-wrap">

              <span className="tech">
                HTML
              </span>

              <span className="tech">
                CSS
              </span>

              <span className="tech">
                JavaScript
              </span>

            </div>

          </div>


          {/* ================= COFFEE ================= */}

          <div className="project-card min-w-0">

            <div
              className="
                w-full
                bg-[#E8E1D8]
                rounded-xl
                overflow-hidden
                mb-5
                sm:mb-6
              "
            >

              <img
                src={coffeeImg}
                alt="Coffee Website"
                className="
                  block
                  w-full
                  h-auto
                  rounded-xl
                  transition-transform
                  duration-500
                  hover:scale-[1.02]
                "
              />

            </div>


            <p
              className="
                text-xs
                sm:text-sm
                text-[#A98788]
                tracking-wide
                mb-2
              "
            >
              02 · Website
            </p>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mb-2
                sm:mb-3
              "
            >
              Coffee Website
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
                mb-4
                sm:mb-5
              "
            >
              A modern coffee experience featuring a warm visual style,
              engaging layouts, and a clean interface designed to showcase
              products and services.
            </p>

            <div className="flex gap-2 flex-wrap">

              <span className="tech">
                HTML
              </span>

              <span className="tech">
                CSS
              </span>

              <span className="tech">
                Tailwind CSS
              </span>

            </div>

          </div>


          {/* ================= TRAVEL ================= */}

          <div className="project-card min-w-0">

            <div
              className="
                w-full
                bg-[#E8E1D8]
                rounded-xl
                overflow-hidden
                mb-5
                sm:mb-6
              "
            >

              <img
                src={travelImg}
                alt="Destination Trip Booking Website"
                className="
                  block
                  w-full
                  h-auto
                  rounded-xl
                  transition-transform
                  duration-500
                  hover:scale-[1.02]
                "
              />

            </div>


            <p
              className="
                text-xs
                sm:text-sm
                text-[#A98788]
                tracking-wide
                mb-2
              "
            >
              03 · Travel
            </p>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mb-2
                sm:mb-3
              "
            >
              Destination Trip Booking
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
                mb-4
                sm:mb-5
              "
            >
              A travel-focused website designed to showcase destinations
              and trip options through an engaging, visually appealing,
              and easy-to-navigate experience.
            </p>

            <div className="flex gap-2 flex-wrap">

              <span className="tech">
                HTML
              </span>

              <span className="tech">
                CSS
              </span>

              <span className="tech">
                JavaScript
              </span>

            </div>

          </div>


          {/* ================= JUNK FOOD ================= */}

          <div className="project-card min-w-0">

            <div
              className="
                w-full
                bg-[#E8E1D8]
                rounded-xl
                overflow-hidden
                mb-5
                sm:mb-6
              "
            >

              <img
                src={junkFoodImg}
                alt="Junk Food Website"
                className="
                  block
                  w-full
                  h-auto
                  rounded-xl
                  transition-transform
                  duration-500
                  hover:scale-[1.02]
                "
              />

            </div>


            <p
              className="
                text-xs
                sm:text-sm
                text-[#A98788]
                tracking-wide
                mb-2
              "
            >
              04 · Food
            </p>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mb-2
                sm:mb-3
              "
            >
              Junk Food Website
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
                mb-4
                sm:mb-5
              "
            >
              A vibrant food website created to present fast-food offerings
              through an engaging layout, clear content structure, and
              user-friendly interface.
            </p>

            <div className="flex gap-2 flex-wrap">

              <span className="tech">
                HTML
              </span>

              <span className="tech">
                CSS
              </span>

              <span className="tech">
                Tailwind CSS
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Projects;