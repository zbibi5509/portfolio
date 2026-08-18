const Education = () => {
  return (
    <section
      id="education"
      className="
        bg-[#F5F1EA]
        py-20
        sm:py-24
        lg:py-28
        px-5
        sm:px-6
        md:px-8
        overflow-hidden
      "
    >

      <div className="max-w-6xl mx-auto">

        {/* ================= HEADING ================= */}

        <div
          className="
            education-heading
            text-center
            mb-12
            sm:mb-14
            lg:mb-16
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
              mb-3
            "
          >
            My Background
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
            Education
          </h2>


          <p
            className="
              mt-4
              text-[#5C514D]
              text-sm
              sm:text-base
              leading-7
              max-w-xl
              mx-auto
            "
          >
            My academic journey and the foundation behind my
            frontend development skills.
          </p>

        </div>


        {/* ================= TIMELINE ================= */}

        <div className="relative max-w-4xl mx-auto">

          {/* Vertical Line */}

          <div
            className="
              absolute
              left-[7px]
              md:left-1/2
              top-0
              bottom-0
              w-px
              bg-[#B8A99A]
              md:-translate-x-1/2
            "
          ></div>


          {/* ================= EDUCATION ITEM 1 ================= */}

          <div
            className="
              education-card
              relative
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
              md:gap-8
              mb-12
              md:mb-14
            "
          >

            {/* Timeline Circle */}

            <div
              className="
                absolute
                left-[1px]
                md:left-1/2
                top-1
                w-3
                h-3
                rounded-full
                bg-[#8B6F68]
                md:-translate-x-1/2
                ring-4
                ring-[#F5F1EA]
                z-10
              "
            ></div>


            {/* Left */}

            <div
              className="
                pl-8
                md:pl-0
                md:pr-12
                md:text-right
              "
            >

              <p
                className="
                  text-[#8B6F68]
                  font-medium
                  text-sm
                  tracking-wide
                "
              >
                2024 — 2028
              </p>


              <h3
                className="
                  mt-2
                  text-xl
                  sm:text-2xl
                  font-semibold
                  text-[#403735]
                  leading-snug
                "
              >
                BS Information Technology
              </h3>

            </div>


            {/* Right */}

            <div
              className="
                pl-8
                md:pl-12
              "
            >

              <div
                className="
                  bg-[#E9E2D9]
                  border
                  border-[#DED7CC]
                  rounded-2xl
                  p-5
                  sm:p-6
                  md:p-7
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >

                <p
                  className="
                    text-[#8B6F68]
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Sadiq Women University
                </p>


                <p
                  className="
                    text-[#5C514D]
                    text-sm
                    sm:text-base
                    leading-7
                  "
                >
                  Currently pursuing my BS in Information Technology,
                  building a strong foundation in web development,
                  programming and modern technologies.
                </p>

              </div>

            </div>

          </div>


          {/* ================= EDUCATION ITEM 2 ================= */}

          <div
            className="
              education-card
              relative
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
              md:gap-8
            "
          >

            {/* Timeline Circle */}

            <div
              className="
                absolute
                left-[1px]
                md:left-1/2
                top-1
                w-3
                h-3
                rounded-full
                bg-[#A98788]
                md:-translate-x-1/2
                ring-4
                ring-[#F5F1EA]
                z-10
              "
            ></div>


            {/* Left */}

            <div
              className="
                pl-8
                md:pl-0
                md:pr-12
                md:text-right
              "
            >

              <p
                className="
                  text-[#8B6F68]
                  font-medium
                  text-sm
                  tracking-wide
                "
              >
                Previous Education
              </p>


              <h3
                className="
                  mt-2
                  text-xl
                  sm:text-2xl
                  font-semibold
                  text-[#403735]
                "
              >
                ICS
              </h3>

            </div>


            {/* Right */}

            <div
              className="
                pl-8
                md:pl-12
              "
            >

              <div
                className="
                  bg-[#E9E2D9]
                  border
                  border-[#DED7CC]
                  rounded-2xl
                  p-5
                  sm:p-6
                  md:p-7
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >

                <p
                  className="
                    text-[#8B6F68]
                    text-sm
                    font-medium
                    mb-2
                  "
                >
                  Government Girls High Secondary School
                </p>


                <p
                  className="
                    text-[#5C514D]
                    text-sm
                    sm:text-base
                    leading-7
                  "
                >
                  Completed my intermediate education in
                  Computer Science, which developed my interest is
                  in technology and software development.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Education;