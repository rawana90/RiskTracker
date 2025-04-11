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
            <a
              href="#"
              className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
            >
              Portfolio
            </a>
            <a
              href="#"
              className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
            >
              Alerts
            </a>
          </div>
        </div>
        <div className="flex items-center">
          <button
            type="button"
            className="!rounded-button bg-custom text-white px-4 py-2 text-sm font-medium hover:bg-indigo-700"
          >
            <i className="fas fa-plus mr-2"></i> Add Stock
          </button>
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
