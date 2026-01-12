"use client";

import Link from "next/link";
import Image from "next/image";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { UserRole } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/ModdeToggle";

export default function Navbar({ userRole }) {
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-full max-w-6xl -translate-x-1/2 px-4">
      <div className="rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-md
        border border-gray-200/50 dark:border-white/10 shadow-lg"
      >
        <div className="px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="LeetLab" width={40} height={40} />
            <span className="font-bold text-2xl tracking-widest">
              <span className="text-indigo-600 dark:text-indigo-400">
                Leet
              </span>
              <span className="text-emerald-500 dark:text-emerald-400">
                Lab
              </span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-x-8">
            {[
              { label: "Problems", href: "/problems" },
              { label: "About", href: "/about" },
              { label: "Profile", href: "/profile" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-600 dark:text-gray-300
                  hover:text-indigo-600 dark:hover:text-indigo-400
                  transition-colors relative
                  after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:w-0 after:bg-indigo-500
                  after:transition-all after:duration-300
                  hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <ModeToggle />

            <SignedIn>
              {userRole === UserRole.ADMIN && (
                <Link href="/create-problems">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-indigo-300 text-indigo-600
                      hover:bg-indigo-50 dark:border-indigo-700
                      dark:text-indigo-300 dark:hover:bg-indigo-950"
                  >
                    Create Problem
                  </Button>
                </Link>
              )}
              <UserButton />
            </SignedIn>

            <SignedOut>
              <div className="flex items-center gap-2">
                <SignInButton>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-sm font-medium
                      hover:bg-indigo-50 dark:hover:bg-indigo-950"
                  >
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button
                    size="sm"
                    className="bg-emerald-500 hover:bg-emerald-600
                      text-white shadow-md"
                  >
                    Sign Up
                  </Button>
                </SignUpButton>
              </div>
            </SignedOut>
          </div>

        </div>
      </div>
    </nav>
  );
}
