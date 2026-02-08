"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const appVersion = process.env.NEXT_PUBLIC_APP_VERSION ?? "dev";
const envName = process.env.NEXT_PUBLIC_ENVIRONMENT ?? "local";
export function Footer() {
  const pathname = usePathname();

  // Do not render on /login
  if (pathname === "/" || pathname === "/login") return null;

  return (
    <footer className="p-4 text-xs sm:text-sm text-gray-500 text-center border-t">
      <span>
        Link Generator Web App © {new Date().getFullYear()} | Version {appVersion} ({envName})
      </span>
      <span className="mx-2">|</span>
      <Link
        href="#"
        className="hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Privacy
      </Link>
      <span className="mx-2">|</span>
      <Link
        href="#"
        className="hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Terms and Conditions
      </Link>
      <span className="mx-2">|</span>
      <Link
        href="#"
        className="hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        AdChoices
      </Link>
    </footer>
  );
}