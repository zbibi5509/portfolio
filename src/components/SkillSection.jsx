import { useEffect } from "react";

const SkillSection = () => {

  useEffect(() => {

    const section = document.querySelector("#skills");

    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {

        if (entries[0].isIntersecting) {
          section.classList.add("show");
          observer.unobserve(section);
        }

      },
      {
        threshold: 0.2
      }
    );

    observer.observe(section);

    return () => observer.disconnect();

  }, []);


  return (
    <section
      id="skills"
      className="
        skills-section
        min-h-screen
        bg-[#F5F1EA]
        py-20
        sm:py-24
        lg:py-28
        flex
        items-center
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
            skills-heading
            text-center
            mb-12
            sm:mb-14
            lg:mb-16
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
              mb-3
            "
          >
            My Skills
          </p>


          <h2
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-semibold
              text-[#403735]
              leading-tight
            "
          >
            Technologies I Work With
          </h2>


          <p
            className="
              text-[#6B716C]
              mt-4
              text-sm
              sm:text-base
              leading-7
              max-w-xl
              mx-auto
            "
          >
            Technologies and tools I use to create
            modern and interactive websites.
          </p>

        </div>


        {/* ================= SKILLS ================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-x-10
            lg:gap-x-16
            gap-y-8
            sm:gap-y-10
            max-w-4xl
            mx-auto
          "
        >


          {/* ================= HTML ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                HTML
              </span>

              <span className="text-[#8A8175] text-sm">
                90%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar html-bar"></div>
            </div>

          </div>


          {/* ================= CSS ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                CSS
              </span>

              <span className="text-[#8A8175] text-sm">
                85%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar css-bar"></div>
            </div>

          </div>


          {/* ================= TAILWIND ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                Tailwind CSS
              </span>

              <span className="text-[#8A8175] text-sm">
                85%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar tailwind-bar"></div>
            </div>

          </div>


          {/* ================= JAVASCRIPT ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                JavaScript
              </span>

              <span className="text-[#8A8175] text-sm">
                65%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar js-bar"></div>
            </div>

          </div>


          {/* ================= REACT ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                React
              </span>

              <span className="text-[#8A8175] text-sm">
                60%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar react-bar"></div>
            </div>

          </div>


          {/* ================= GITHUB ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                Git & GitHub
              </span>

              <span className="text-[#8A8175] text-sm">
                70%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar github-bar"></div>
            </div>

          </div>


          {/* ================= VERCEL ================= */}

          <div className="skill-item w-full">

            <div
              className="
                flex
                justify-between
                w-full
                mb-3
              "
            >
              <span className="text-[#2F3E35] font-medium">
                Vercel
              </span>

              <span className="text-[#8A8175] text-sm">
                65%
              </span>
            </div>


            <div
              className="
                w-full
                h-[6px]
                bg-[#E3DDD3]
                rounded-full
                overflow-hidden
              "
            >
              <div className="skill-bar vercel-bar"></div>
            </div>

          </div>


        </div>

      </div>

    </section>
  );
};

export default SkillSection;