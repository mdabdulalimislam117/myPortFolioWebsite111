 import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AiOutlineLogout } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { currentUser, logout, getUserInfo } = useAuth();
  const navbarRef = useRef(null);

  const activeStyle = ({ isActive }) =>
    isActive
      ? "font-semibold text-red-500"
      : "font-medium text-white hover:text-red-500";

  const isLogin = !currentUser?.emailVerified;
  const isThirdPartyLogin =
    currentUser?.providerData[0]?.providerId === "github.com" ||
    currentUser?.providerData[0]?.providerId === "facebook.com" ||
    currentUser?.isAnonymous;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 67) {
        navbarRef.current?.classList.add("stickyNavbar");
      } else {
        navbarRef.current?.classList.remove("stickyNavbar");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Skills", to: "/skills" },
    { name: "Projects", to: "/project" },
    { name: "Journey", to: "/journey" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav ref={navbarRef} className="fixed top-0 z-50 w-full bg-black shadow-sm">
      <div className="navbar container mx-auto px-4 py-[27px]">
        {/* Logo */}
        <div className="navbar-start">
          <Link to="/" className="text-2xl font-bold text-green-700">
            MD : Abdul Alim
            <hr className="mt-1 h-[2px] w-full bg-green-800" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex navbar-center">
          <ul className="flex gap-[33px] font-bold text-2xl">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={activeStyle}>
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu */}
        <div className="navbar-end lg:hidden">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 w-48 rounded-box bg-base-100 p-2 shadow"
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={activeStyle}>
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* User Actions */}
        <div className="navbar-end hidden lg:flex gap-4 items-center">
          {isLogin ? (
            <>
              <Link to="/auth/login" className="btn btn-sm btn-outline">
                Login
              </Link>
              <Link to="/auth/signup" className="btn btn-sm btn-outline">
                Sign Up
              </Link>
               
            </>
          ) : (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar cursor-pointer">
                <div className="w-8 rounded-full ring ring-primary ring-offset-2">
                  <img
                    src={
                      currentUser.photoURL ||
                      "https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
                    }
                    alt="avatar"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-[1] mt-3 w-40 rounded-box bg-base-100 p-2 shadow"
              >
                <li>
                  <Link to="/profile" className="flex items-center gap-2">
                    <FaUser className="text-blue-500" />
                    Profile
                  </Link>
                </li>
                <li onClick={logout}>
                  <span className="flex items-center gap-2 cursor-pointer">
                    <AiOutlineLogout className="text-red-500" />
                    Logout
                  </span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
