"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg rounded-xl mx-6 mt-6 px-6 py-4 flex justify-between items-center relative z-50">
      
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <Image
          src="/images/heart-rate.png"
          alt="Life Save Aid Logo"
          width={40}
          height={40}
        />
        <span className="text-red-600 font-extrabold text-2xl tracking-wider">
          Life Save Aid
        </span>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-6 font-semibold">
        {["home", "services", "contact"].map((link) => (
          <li key={link} className="relative group">
            <Link
              href={`/${link === "home" ? "" : link}`}
              className="text-gray-700 hover:text-red-600 transition-colors font-semibold"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
            {/* Animated underline */}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all"></span>
          </li>
        ))}
      </ul>

      {/* Emergency Button */}
      <div className="hidden md:block">
        <Link href="/emergency">
          <Button className="bg-red-600 hover:bg-red-700 text-white shadow-lg">
            Emergency
          </Button>
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 focus:outline-none"
        >
          <svg
            className="w-6 h-6 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl rounded-xl py-2 flex flex-col z-50"
          >
            {["home", "services", "contact"].map((link) => (
              <Link
                key={link}
                href={`/${link === "home" ? "" : link}`}
                className="px-4 py-2 hover:bg-red-50 text-red-600 font-semibold transition-colors rounded"
                onClick={() => setIsOpen(false)}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </Link>
            ))}
            <Link
              href="/emergency"
              className="px-4 py-2 mt-2 text-center font-semibold text-white bg-red-600 rounded hover:bg-red-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Emergency
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
