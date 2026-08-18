import { useEffect } from "react";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  useEffect(() => {
    const footer = document.querySelector(".footer-section");

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("show");
          observer.unobserve(footer);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="contact"
      className="
        footer-section
        bg-[#E8DDD7]
        text-[#403936]
        overflow-hidden
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          w-full
          px-5
          sm:px-8
          md:px-10
          lg:px-14
          py-14
          sm:py-16
          md:py-20
          lg:py-24
        "
      >
        {/* ================= MAIN FOOTER ================= */}

        <div
          className="
            footer-item
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-12
            md:gap-16
            lg:gap-24
          "
        >
          {/* ================= LEFT ================= */}

          <div className="text-center lg:text-left">

            {/* Logo */}

            <div
              className="
                w-14
                h-14
                md:w-16
                md:h-16
                mx-auto
                lg:mx-0
                rounded-full
                border
                border-[#8B6F68]/40
                flex
                items-center
                justify-center
                mb-6
              "
            >
              <span
                className="
                  text-lg
                  md:text-xl
                  font-medium
                  tracking-wide
                  text-[#8B6F68]
                "
              >
                ZB
              </span>
            </div>

            {/* Name */}

            <h2
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-medium
                tracking-wide
              "
            >
              Zainab Bibi
            </h2>

            {/* Profession */}

            <p
              className="
                mt-2
                text-sm
                md:text-base
                tracking-wide
                text-[#8B6F68]
              "
            >
              Frontend Developer
            </p>

            {/* Intro */}

            <p
              className="
                mt-5
                md:mt-6
                max-w-md
                mx-auto
                lg:mx-0
                text-sm
                md:text-base
                leading-7
                text-[#6F6863]
              "
            >
              I create clean, responsive and user-friendly
              websites with a focus on simple and thoughtful design.
            </p>

          </div>


          {/* ================= RIGHT ================= */}

          <div
            className="
              flex
              flex-col
              justify-end
              w-full
              max-w-xl
              mx-auto
              lg:mx-0
            "
          >

            <p
              className="
                text-xs
                md:text-sm
                uppercase
                tracking-[0.2em]
                text-[#9A8F89]
                mb-4
                md:mb-5
              "
            >
              Get in touch
            </p>


            {/* ================= GMAIL ================= */}

            <a
              href="mailto:zbibi5509@gmail.com"
              className="
                flex
                items-center
                gap-4
                py-3
                border-b
                border-[#8B6F68]/15
                text-sm
                md:text-base
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              <FaEnvelope
                className="
                  text-[#8B6F68]
                  text-base
                  md:text-lg
                  shrink-0
                "
              />

              <span className="break-all sm:break-normal">
                zbibi5509@gmail.com
              </span>
            </a>


            {/* ================= PHONE ================= */}

            <a
              href="tel:03126886858"
              className="
                flex
                items-center
                gap-4
                py-3
                border-b
                border-[#8B6F68]/15
                text-sm
                md:text-base
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              <FaPhone
                className="
                  text-[#8B6F68]
                  text-base
                  md:text-lg
                  shrink-0
                "
              />

              <span>
                +92 312 6886858
              </span>
            </a>


            {/* ================= LOCATION ================= */}

            <div
              className="
                flex
                items-center
                gap-4
                py-3
                border-b
                border-[#8B6F68]/15
                text-sm
                md:text-base
                text-[#6F6863]
              "
            >
              <FaMapMarkerAlt
                className="
                  text-[#8B6F68]
                  text-base
                  md:text-lg
                  shrink-0
                "
              />

              <span>
                Bahawalpur, Pakistan
              </span>
            </div>


            {/* ================= GITHUB ================= */}

            <a
              href="https://github.com/zbibi5509"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                items-center
                gap-4
                py-3
                border-b
                border-[#8B6F68]/15
                text-sm
                md:text-base
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              <FaGithub
                className="
                  text-[#8B6F68]
                  text-base
                  md:text-lg
                  shrink-0
                "
              />

              <span className="break-all sm:break-normal">
                github.com/zbibi5509
              </span>
            </a>

          </div>

        </div>


        {/* ================= DIVIDER ================= */}

        <div
          className="
            footer-item
            mt-12
            md:mt-16
            lg:mt-20
            border-t
            border-[#8B6F68]/20
          "
        />


        {/* ================= BOTTOM ================= */}

        <div
          className="
            footer-bottom
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
            pt-6
          "
        >

          {/* Navigation */}

          <nav
            className="
              flex
              flex-wrap
              justify-center
              items-center
              gap-x-5
              sm:gap-x-6
              gap-y-3
            "
          >

            <a
              href="#home"
              className="
                text-xs
                md:text-sm
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Home
            </a>

            <a
              href="#about"
              className="
                text-xs
                md:text-sm
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              About
            </a>

            <a
              href="#skills"
              className="
                text-xs
                md:text-sm
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Skills
            </a>

            <a
              href="#projects"
              className="
                text-xs
                md:text-sm
                text-[#6F6863]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Projects
            </a>

          </nav>


          {/* Copyright */}

          <p
            className="
              text-xs
              md:text-sm
              text-[#7A736E]
              text-center
            "
          >
            © 2026 Zainab Bibi
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;