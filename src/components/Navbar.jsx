import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ImageMagnifier } from "./ui/magnifier";

export const aNavBar = {
  className:
    "[&_a]:hidden [&_a]:sm:inline [&_a]:no-underline [&_a]:text-black [&_a]:relative [&_a]:before:content-['']",
  className2:
    "[&_a]:before:absolute [&_a]:before:-bottom-2.5 [&_a]:before:left-0 [&_a]:before:w-0 [&_a]:before:h-0.75 ",
  className3:
    "[&_a]:before:bg-[#898a8b] [&_a]:before:transition-all [&_a]:before:duration-500 [&_a]:hover:before:w-full",
};

export default function Navbar({
  isAuthenticated,
  userName,
  canAccessUsers,
  onHome,
  onSignUp,
  onLogin,
  onUser,
  onLogout,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleHome = (event) => {
    event.preventDefault();
    onHome();
    setIsMenuOpen(false);
  };

  const handleUsers = (event) => {
    event.preventDefault();
    onUser();
    setIsMenuOpen(false);
  };

  return (
    <div className="mt-2 mb-12 px-4">
      <div className="flex justify-between border-b border-[#e5e8eb] pb-4 ">
        <div className="flex items-center ml-[2.5%] cursor-pointer">
          <ImageMagnifier src={"/assets/logo.svg"} alt={"logo DibiEdu"} />
        </div>
        <div
          className={`hidden sm:flex gap-4 items-center mr-[2.5%] sm:px-0 ${aNavBar.className} ${aNavBar.className2} ${aNavBar.className3}`}
        >
          <a href="#" onClick={handleHome}>
            Home
          </a>
          <Link to="/#courses">Courses</Link>
          <Link to="/about">About</Link>
          {isAuthenticated && canAccessUsers && (
            <a href="#users" onClick={handleUsers}>
              Users
            </a>
          )}
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-600">
                Hello, {userName || "user"}
              </span>
              <Button
                onClick={onLogout}
                className="bg-[#125ced] text-white transition-colors"
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onLogin}
                className="cursor-pointer border-0 bg-transparent px-2 text-[#125ced]"
              >
                Log In
              </button>
              <Button
                onClick={onSignUp}
                className="bg-[#125ced] text-white transition-colors"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
        <button
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mr-[2.5%] inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 sm:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${isMenuOpen ? "flex" : "hidden"} mb-6 flex-col gap-1 rounded-lg border border-slate-200 bg-white p-3 shadow-sm sm:hidden`}
      >
        <a
          href="#"
          onClick={handleHome}
          className="rounded-md px-3 py-2 text-slate-800 no-underline hover:bg-slate-100"
        >
          Home
        </a>
        <Link
          to="/#courses"
          onClick={() => setIsMenuOpen(false)}
          className="rounded-md px-3 py-2 text-slate-800 no-underline hover:bg-slate-100"
        >
          Courses
        </Link>
        <Link
          to="/about"
          onClick={() => setIsMenuOpen(false)}
          className="rounded-md px-3 py-2 text-slate-800 no-underline hover:bg-slate-100"
        >
          About
        </Link>

        {isAuthenticated && canAccessUsers && (
          <a
            href="#users"
            onClick={handleUsers}
            className="rounded-md px-3 py-2 text-slate-800 no-underline hover:bg-slate-100"
          >
            Users
          </a>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-600">
                Hello, {userName || "user"}
              </span>
              <Button
                onClick={() => {
                  onLogout();
                  setIsMenuOpen(false);
                }}
                className="mt-0 bg-[#125ced] text-white transition-colors"
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  onLogin();
                  setIsMenuOpen(false);
                }}
                className="cursor-pointer border-0 bg-transparent px-2 text-[#125ced]"
              >
                Log In
              </button>
              <Button
                onClick={() => {
                  onSignUp();
                  setIsMenuOpen(false);
                }}
                className="mt-0 bg-[#125ced] text-white transition-colors"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}
