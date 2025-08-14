"use client"

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";

export default function NavbarWrapper() {
    const pathname = usePathname();

    // Adjust conditions as needed
    const showNavbar = pathname === "/" || pathname.startsWith("/dashboard");

    return showNavbar ? <Navbar /> : null;
}
