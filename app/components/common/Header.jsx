"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [nestedDropdownOpen, setNestedDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <nav className="w-full bg-black border-b border-gray-700">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-7"
              alt="Flowbite Logo"
            />

            <span className="text-xl font-semibold text-white">
              Flowbite
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center p-2 w-10 h-10 text-white rounded-lg md:hidden hover:bg-gray-700"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <span className="text-2xl">✕</span>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth={2}
                  d="M5 7h14M5 12h14M5 17h14"
                />
              </svg>
            )}
          </button>

          {/* Navigation Links */}
          <div
            className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`}
          >
            <ul className="flex flex-col md:flex-row md:items-center md:space-x-8 mt-4 md:mt-0 p-4 md:p-0 border border-gray-700 md:border-0 rounded-lg md:rounded-none bg-gray-900 md:bg-black">

              {/* Home */}
              <li>
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-3 text-white hover:text-blue-400"
                >
                  Home
                </Link>
              </li>

              {/* Dropdown */}
              <li className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center justify-between w-full py-2 px-3 text-white hover:text-blue-400"
                >
                  Dropdown

                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m19 9-7 7-7-7"
                    />
                  </svg>
                </button>

                {dropdownOpen && (
                  <div className="md:absolute md:top-full md:left-0 mt-2 w-48 bg-white rounded-lg shadow-lg">
                    <ul className="py-2 text-sm text-gray-700">

                      <li>
                        <Link
                          href="/Dashboard"
                          onClick={() => {
                            setDropdownOpen(false);
                            setIsOpen(false);
                          }}
                          className="block px-4 py-2 hover:bg-gray-100"
                        >
                          Dashboard
                        </Link>
                      </li>

                      {/* Nested Dropdown */}
                      <li>
                        <button
                          onClick={() =>
                            setNestedDropdownOpen(!nestedDropdownOpen)
                          }
                          className="flex justify-between items-center w-full px-4 py-2 hover:bg-gray-100"
                        >
                          More Options
                          <span>›</span>
                        </button>

                        {nestedDropdownOpen && (
                          <ul className="bg-gray-100">
                            <li>
                              <Link
                                href="/Overview"
                                className="block px-6 py-2 hover:bg-gray-200"
                                onClick={() => setIsOpen(false)}
                              >
                                Overview
                              </Link>
                            </li>

                            <li>
                              <Link
                                href="/Downloads"
                                className="block px-6 py-2 hover:bg-gray-200"
                                onClick={() => setIsOpen(false)}
                              >
                                Downloads
                              </Link>
                            </li>
                          </ul>
                        )}
                      </li>

                      <li>
                        <Link
                          href="/Earnings"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setIsOpen(false)}
                        >
                          Earnings
                        </Link>
                      </li>

                    </ul>
                  </div>
                )}
              </li>

              {/* Services */}
              <li>
                <Link
                  href="/Services"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-3 text-white hover:text-blue-400"
                >
                  Services
                </Link>
              </li>

              {/* Pricing */}
              <li>
                <Link
                  href="/Pricing"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-3 text-white hover:text-blue-400"
                >
                  Pricing
                </Link>
              </li>

              {/* Contact */}
              <li>
                <Link
                  href="/Contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-3 text-white hover:text-blue-400"
                >
                  Contact
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}