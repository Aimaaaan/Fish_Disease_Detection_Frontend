"use client";

import { usePathname } from "next/navigation";
import Navbar from "./navbar";

export default function NavWrapper() {
  const pathname = usePathname();

  // Hide navbar only on login page
  if (pathname === "/login") return null;

  return <Navbar />;
}
