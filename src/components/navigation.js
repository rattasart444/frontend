
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "หน้าแรก" },
    { href: "/about", label: "เกี่ยวกับ" },
    { href: "/service", label: "บริการของเรา" },
    { href: "/contact", label: "ติดต่อ" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-gray-200/70 shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition duration-300">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 3v18m9-9H3"
                />
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MyWebsite
              </h1>
              <p className="text-[10px] tracking-[2px] text-gray-400 font-semibold">
                YOUR DIGITAL WORLD
              </p>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-2">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2.5 text-sm font-semibold text-gray-600 rounded-xl hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}

            {/* REGISTER */}
            <Link
              href="/register"
              className="ml-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              สมัครสมาชิก
            </Link>

            {/* USERS */}
            <Link
              href="/users"
              className="px-5 py-2.5 rounded-xl border border-purple-200 bg-purple-50 text-purple-700 text-sm font-bold hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300"
            >
              ผู้ใช้งาน
            </Link>

          </div>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="เปิด/ปิดเมนู"
            aria-expanded={isOpen}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition duration-300"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen
              ? "max-h-96 opacity-100 pb-5"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition duration-300"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="mt-2 px-4 py-3 rounded-xl text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md hover:shadow-lg transition duration-300"
            >
              สมัครสมาชิก
            </Link>

            <Link
              href="/users"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-xl text-center bg-purple-50 text-purple-700 border border-purple-200 font-bold hover:bg-purple-600 hover:text-white transition duration-300"
            >
              ผู้ใช้งาน
            </Link>

          </div>
        </div>

      </div>
    </nav>
  );
}
