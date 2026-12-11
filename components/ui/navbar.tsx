
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Hobbies", href: "/hobbies" },
  { name: "Education", href: "/education" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-center pt-6">
      <div className="flex items-center gap-1 rounded-full bg-white p-2 shadow-md">

        {navLinks.map((link) => {
          const active = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`
                rounded-full px-6 py-3
                transition-all duration-300 ease-in-out
                ${
                  active
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              {link.name}
            </Link>
          );
        })}

      </div>
    </nav>
  );
}
