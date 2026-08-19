import img1 from "../assets/ChatGPT Image Aug 19, 2026, 12_51_22 AM.png";

const IntroSection = () => {
  return (
    <section
      id="intro"
      className="
        min-h-[calc(100vh-82px)]
        bg-[#F5F1EA]
        flex
        items-center
        overflow-hidden
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          w-full
          px-5
          sm:px-6
          md:px-8
          lg:px-12
          py-12
          sm:py-14
          md:py-16
          lg:py-20
        "
      >

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-12
            sm:gap-14
            md:gap-16
            lg:gap-20
            items-center
          "
        >

          {/* ================= IMAGE ================= */}

          <div
            className="
              animate-section
              intro-image
              flex
              justify-center
              order-2
              lg:order-1
            "
          >

            <div
              className="
                w-[220px]
                h-[220px]

                xs:w-[240px]
                xs:h-[240px]

                sm:w-[300px]
                sm:h-[300px]

                md:w-[350px]
                md:h-[350px]

                lg:w-[390px]
                lg:h-[390px]

                xl:w-[420px]
                xl:h-[420px]

                rounded-full
                overflow-hidden
                border-[6px]
                 sm:border-8
                 border-[#DED7CC]

                shadow-xl
              transition-transform duration-500 hover:scale-110

              "
            >

                <img
                src={img1}
                alt="Zainab Bibi"
                className="
                  w-full
                  h-auto pt-2
                  object-contain
                "
              />
 
            </div>

          </div>


          {/* ================= TEXT ================= */}

          <div
            className="
              animate-section
              intro-text
              text-center
              lg:text-left
              order-1
              lg:order-2
            "
          >

            {/* Small Heading */}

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
              A Little About Me
            </p>


            {/* Main Heading */}

            <h1
              className="
                mt-3
                sm:mt-4

                text-3xl
                xs:text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-5xl
                xl:text-6xl

                font-semibold
                leading-tight
                text-[#403735]
              "
            >
              Nice to meet you

              <span
                className="
                  block
                  mt-1
                  text-[#8B6F68]
                "
              >
                I'm Zainab Bibi
              </span>
            </h1>


            {/* Description */}

            <p
              className="
                mt-5
                sm:mt-6

                text-base
                sm:text-lg
                md:text-xl

                text-[#5C514D]

                leading-7
                sm:leading-8

                max-w-xl

                mx-auto
                lg:mx-0
              "
            >
  A frontend developer in the making, passionate about transforming ideas
  into clean, meaningful digital experiences. Continuously learning and
  exploring modern frontend technologies to build responsive, smooth, and
  user-friendly websites with a thoughtful approach to design and interaction.
            </p>


            {/* Button */}

            <a
              href="#projects"
              className="
                inline-block

                mt-7
                sm:mt-8

                px-6
                sm:px-7

                py-3
                sm:py-3.5

                rounded-full

                bg-[#8B6F68]
                text-white

                text-sm
                font-medium

                transition-all
                duration-300

                hover:bg-[#A98788]
                hover:-translate-y-1
              "
            >
              Explore My Work
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default IntroSection;