import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
  return (
    <header className="container mx-auto text-sm">
      <div className="bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] flex justify-between px-4 py-2 text-white flex-wrap gap-4 font-bold">
        <div className="flex flex-wrap gap-4">
          <Link
            to="/site-map"
            className="text-white no-underline"
          >
            Site map
          </Link>
        </div>
        <div className="flex flex-col">
          <Link
            to="/public/assets/pdfs/Membership_Application_IZBC_sep2022.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white no-underline"
          >
            Become a Member now!
          </Link>
          <Link
            to="https://docs.google.com/forms/d/e/1FAIpQLScqidx5_rW1gyUGxdv5XcK_r_bIIxk7z-BBtPHwqSODQSa7bA/viewform?usp=pp_url"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white no-underline"
          >
            Register Via Google Form
          </Link>
        </div>
        <div>
          <Link
            to="/pages/screenreader-access"
            className="text-white no-underline"
          >
            Screen Reader Access
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-[#f2f2f2] text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between px-4 py-2">
          {/* Logo + Toggle */}
          <div className="flex items-center justify-between w-full lg:w-auto">
            <Link to="" className="block h-[170px] w-[170px]">
              <img
                src="https://izbc.org/public/assets/images/logo.png"
                alt="IZBC"
                className=""
              />
            </Link>
            <button
              id="mobile-toggle"
              className="lg:hidden text-black focus:outline-none"
              type="button"
              onClick={()=>{setShowMenu(!showMenu)}}
            >
              <span className="flex flex-col gap-1">
                <span className="block w-6 h-0.5 bg-black"></span>
                <span className="block w-4 h-0.5 bg-black"></span>
              </span>
            </button>
          </div>
          <div className={`w-full overflow-hidden transition-all duration-700 ease-in-out ${
    showMenu ? 'max-h-[1000px]' : 'max-h-0'} lg:flex lg:items-center lg:w-auto mt-4 lg:mt-0 uppercase text-[#b3530b]`}>
            <ul className="flex flex-col lg:flex-row gap-10 px-4 lg:px-0 font-semibold">
              <li>
                <Link
                  to=""
                  className="hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/founding-members"
                  className="hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/constitution-of-the-council"
                  className="hover:underline"
                >
                  Constitution of the Council
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="hover:underline"
                >
                  Media Centre
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/contact-us"
                  className="hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className={`w-full hidden lg:flex lg:items-center lg:w-auto mt-4 lg:mt-0 uppercase text-[#b3530b]`}>
            <ul className="flex flex-col lg:flex-row gap-10 px-4 lg:px-0 font-semibold whitespace-nowrap text-xs">
              <li>
                <Link
                  to=""
                  className="hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/founding-members"
                  className="hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/constitution-of-the-council"
                  className="hover:underline"
                >
                  Constitution of the Council
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="hover:underline"
                >
                  Media Centre
                </Link>
              </li>
              <li>
                <Link
                  to="/pages/contact-us"
                  className="hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
