import React from "react";
import Logo from '../images/logo.jpeg'


const Navbar = ({}) => (
  <nav className="bg-white border-b border-gray-200">
    <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex">
          <div className="flex-shrink-0 flex items-center">
            <img
              className="h-16 w-auto"
              src={Logo}
              alt="Logo"
            />
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <a
              href="#"
              className="border-custom text-custom border-b-2 inline-flex items-center px-1 pt-1 text-sm font-medium"
            >
              Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
