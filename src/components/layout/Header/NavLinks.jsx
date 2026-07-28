import { NavLink } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const NavLinks = () => {
  return (
    <ul className="flex items-center gap-14">
      {links.map((link) => (
        <li key={link.name}>
          <NavLink
            to={link.path}
            className={({ isActive }) =>
              `
              relative
              text-[16px]
              font-medium
              tracking-wide
              transition-all
              duration-300

              ${
                isActive
                  ? "text-[#D4AF37]"
                  : "text-white hover:text-[#D4AF37]"
              }

              after:absolute
              after:left-1/2
              after:-translate-x-1/2
              after:-bottom-2
              after:h-[2px]
              after:w-0
              after:bg-[#D4AF37]
              after:rounded-full
              after:transition-all
              after:duration-300

              hover:after:w-full
              `
            }
          >
            {link.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavLinks;