const MyExpertise = () => {
  return (
    <section
      id="expertise"
      className="
        expertise-section
        min-h-screen
        bg-[#F8F6F1]
        py-16
        sm:py-20
        md:py-24
        flex
        items-center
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
            expertise-heading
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
            What I Do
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
            Building Digital Experiences
          </h2>
        </div>


        {/* ================= CARDS ================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            gap-6
            sm:gap-7
            md:gap-8
          "
        >

          {/* ================= CARD 1 ================= */}

          <div
            className="
              expertise-card
              p-6
              sm:p-7
              md:p-8
            "
          >
            <span
              className="
                text-[#D4AF37]
                tracking-[2px]
                text-sm
              "
            >
              01
            </span>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mt-5
                sm:mt-6
                mb-3
                sm:mb-4
              "
            >
              Frontend Development
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
              "
            >
              Build clean, responsive websites using modern frontend
              technologies with a focus on usability and performance.
            </p>
          </div>


          {/* ================= CARD 2 ================= */}

          <div
            className="
              expertise-card
              p-6
              sm:p-7
              md:p-8
            "
          >
            <span
              className="
                text-[#D4AF37]
                tracking-[2px]
                text-sm
              "
            >
              02
            </span>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mt-5
                sm:mt-6
                mb-3
                sm:mb-4
              "
            >
              UI Design
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
              "
            >
              Create clean and intuitive interfaces with thoughtful
              layouts, balanced visuals, and attention to detail.
            </p>
          </div>


          {/* ================= CARD 3 ================= */}

          <div
            className="
              expertise-card
              p-6
              sm:p-7
              md:p-8
            "
          >
            <span
              className="
                text-[#D4AF37]
                tracking-[2px]
                text-sm
              "
            >
              03
            </span>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-semibold
                text-[#2F3E35]
                mt-5
                sm:mt-6
                mb-3
                sm:mb-4
              "
            >
              Interactive Experiences
            </h3>

            <p
              className="
                text-sm
                sm:text-base
                text-[#6B716C]
                leading-7
              "
            >
              Add smooth interactions and subtle animations to create
              engaging and enjoyable web experiences.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MyExpertise;