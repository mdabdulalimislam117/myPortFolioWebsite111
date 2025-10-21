import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AiOutlineLogout } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navbarRef = useRef(null);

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
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-700 relative hover:text-fuchsia-600"
        >
          MD : Abdul Alim
          <hr className="mt-1 h-[2px] w-full bg-green-800 p-[2px] hover:text-fuchsia-600" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-10 font-semibold text-lg">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative px-1 py-1 ${
                    isActive ? "text-red-500" : "text-white hover:text-red-500"
                  } before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-red-500 before:transition-all before:duration-300 hover:before:w-full`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop User Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {isLogin ? (
            <>
              <Link
                to="/auth/login"
                className="btn btn-sm btn-outline hover:bg-fuchsia-800 text-white"
              >
                Login
              </Link>
              <Link
                to="/auth/signup"
                className="btn btn-sm btn-outline hover:bg-fuchsia-800 text-white"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar cursor-pointer">
                <div className="w-8 rounded-full ring ring-primary ring-offset-2">
                  <img
                    src={currentUser.photoURL || "https://ibb.co.com/Fq0Tmddx"}
                    alt="picture"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-[1] mt-3 w-40 rounded-box bg-black p-2 shadow-lg"
              >
                <li>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 text-white"
                  >
                    <FaUser className="text-blue-500" />
                    Profile
                  </Link>
                </li>
                <li onClick={logout}>
                  <span className="flex items-center gap-2 cursor-pointer text-white">
                    <AiOutlineLogout className="text-red-500" />
                    Logout
                  </span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost">
              <svg
                className="h-6 w-6 text-white"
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
              className="menu menu-sm dropdown-content mt-3 w-48 rounded-box bg-black p-2 shadow-lg"
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `relative px-2 py-1 block ${
                        isActive
                          ? "text-red-500"
                          : "text-white hover:text-red-500"
                      } before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-red-500 before:transition-all before:duration-300 hover:before:w-full`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}

              {/* Mobile Login / Signup or User */}
              {isLogin ? (
                <>
                  <li>
                    <Link
                      to="/auth/login"
                      className="btn btn-sm btn-outline w-full text-white hover:bg-fuchsia-800"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/auth/signup"
                      className="btn btn-sm btn-outline w-full text-white hover:bg-fuchsia-800"
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              ) : (
                <li className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="avatar cursor-pointer">
                    <div className="w-8 rounded-full ring ring-primary ring-offset-2">
                      <img
                        src={currentUser.photoURL || "https://ibb.co.com/Fq0Tmddx"}
                        alt="picture"
                      />
                    </div>
                  </div>
                  <ul
                    tabIndex={0}
                    className="menu dropdown-content z-[1] mt-3 w-40 rounded-box bg-black p-2 shadow-lg"
                  >
                    <li>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 text-white"
                      >
                        <FaUser className="text-blue-500" />
                        Profile
                      </Link>
                    </li>
                    <li onClick={logout}>
                      <span className="flex items-center gap-2 cursor-pointer text-white">
                        <AiOutlineLogout className="text-red-500" />
                        Logout
                      </span>
                    </li>
                  </ul>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
