import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="w-full bg-[#F5F1EA] border-b border-[#DED7CC]">

      <div
        className="
          max-w-7xl
          mx-auto
          min-h-[82px]
          px-5
          sm:px-6
          md:px-8
          flex
          items-center
          justify-between
        "
      >

        {/* Logo */}

        <div
          className="
            text-[24px]
            sm:text-[26px]
            md:text-[28px]
            font-semibold
            tracking-wide
            text-[#403735]
          "
        >
          Zainab<span className="text-[#A98788]">.</span>
        </div>


        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-7 xl:gap-10">

          <a
            href="#education"
            className="
              relative
              text-[15px]
              font-medium
              text-[#5C514D]
              hover:text-[#8B6F68]
              transition-colors
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[1.5px]
              after:w-0
              after:bg-[#A98788]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            Education
          </a>

          <a
            href="#about"
            className="
              relative
              text-[15px]
              font-medium
              text-[#5C514D]
              hover:text-[#8B6F68]
              transition-colors
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[1.5px]
              after:w-0
              after:bg-[#A98788]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            About
          </a>

          <a
            href="#skills"
            className="
              relative
              text-[15px]
              font-medium
              text-[#5C514D]
              hover:text-[#8B6F68]
              transition-colors
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[1.5px]
              after:w-0
              after:bg-[#A98788]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            Skills
          </a>

          <a
            href="#expertise"
            className="
              relative
              text-[15px]
              font-medium
              text-[#5C514D]
              hover:text-[#8B6F68]
              transition-colors
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[1.5px]
              after:w-0
              after:bg-[#A98788]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            Expertise
          </a>

          <a
            href="#projects"
            className="
              relative
              text-[15px]
              font-medium
              text-[#5C514D]
              hover:text-[#8B6F68]
              transition-colors
              duration-300
              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[1.5px]
              after:w-0
              after:bg-[#A98788]
              after:transition-all
              after:duration-300
              hover:after:w-full
            "
          >
            Projects
          </a>

        </div>


        {/* Desktop Let's Talk */}

        <a
          href="#contact"
          className="
            hidden
            lg:block
            px-6
            py-3
            rounded-full
            bg-[#8B6F68]
            text-white
            text-sm
            font-medium
            shadow-sm
            hover:bg-[#A98788]
            hover:shadow-md
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          Let's Talk
        </a>


        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            lg:hidden
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-full
            text-[#5C514D]
            hover:text-[#8B6F68]
            hover:bg-[#E8DDD7]
            transition-all
            duration-300
          "
          aria-label="Open navigation menu"
        >
          {menuOpen ? (
            <FaXmark className="text-xl" />
          ) : (
            <FaBars className="text-xl" />
          )}
        </button>

      </div>


      {/* Mobile Menu */}

      {menuOpen && (
        <div
          className="
            lg:hidden
            w-full
            bg-[#F5F1EA]
            border-t
            border-[#DED7CC]
            shadow-sm
          "
        >

          <div
            className="
              px-6
              py-7
              flex
              flex-col
              items-center
              gap-5
            "
          >

            <a
              href="#education"
              onClick={closeMenu}
              className="
                text-[15px]
                font-medium
                text-[#5C514D]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Education
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="
                text-[15px]
                font-medium
                text-[#5C514D]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              About
            </a>

            <a
              href="#skills"
              onClick={closeMenu}
              className="
                text-[15px]
                font-medium
                text-[#5C514D]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Skills
            </a>

            <a
              href="#expertise"
              onClick={closeMenu}
              className="
                text-[15px]
                font-medium
                text-[#5C514D]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Expertise
            </a>

            <a
              href="#projects"
              onClick={closeMenu}
              className="
                text-[15px]
                font-medium
                text-[#5C514D]
                hover:text-[#8B6F68]
                transition-colors
                duration-300
              "
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="
                mt-2
                px-6
                py-3
                rounded-full
                bg-[#8B6F68]
                text-white
                text-sm
                font-medium
                hover:bg-[#A98788]
                transition-all
                duration-300
              "
            >
              Let's Talk
            </a>

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;