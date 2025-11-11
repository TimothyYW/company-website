"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const session = useSession();

  return (
    <div className="container mx-auto flex items-center justify-between p-4">
      <img src="/Rumah_Sakit_Grestelina.webp" alt="Logo" className="h-10" />

      <div className="flex items-center gap-4">
        <Link href="/#bloglist" className="hover:underline">Blog</Link>
        <Link href="/write" className="hover:underline">Write</Link>
        <Link href="/#aboutus" className="hover:underline">About us</Link>

        {session.status === "unauthenticated" ? (
          <Link href="/login">
            <Button>Sign In</Button>
          </Link>
        ) : (
          <Button variant="destructive" onClick={() => signOut()}>
            Sign Out
          </Button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
