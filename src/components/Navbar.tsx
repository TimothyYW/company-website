"use client";

import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const session = useSession();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center">
          <Image
            src="/Rumah_Sakit_Grestelina.webp"
            alt="Grestelina Hospital"
            width={120}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/#aboutus" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            About Us
          </Link>
          <Link href="/#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="/#team" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Our Team
          </Link>
          <Link href="/#bloglist" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            Blog
          </Link>

          {session.status === "unauthenticated" ? (
            <Link href="/login">
              <Button size="sm">Sign In</Button>
            </Link>
          ) : (
            <Button size="sm" variant="destructive" onClick={() => signOut()}>
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
