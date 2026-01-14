import { redirect } from "next/navigation";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

import { UserRole } from "@prisma/client";
import { currentUser } from "@clerk/nextjs/server";
import { currentUserRole } from "@/lib/module/auth/actions";
import { ModeToggle } from "@/components/ui/ModeToggle";
import  CreateProblemForm  from "@/lib/module/problems/components/create-problem-form";
  
export default async function CreateProblemPage() {
  const user = await currentUser();
  const userRole = await currentUserRole();

  if (userRole !== UserRole.ADMIN) {
    redirect("/");
  }

  return (
    <section className="flex flex-col mx-4 my-4">
        <div
          className="
            flex items-center justify-between w-full
            rounded-xl px-6 py-4
            border border-border
            bg-background
            shadow-sm
            dark:shadow-[0_0_25px_rgba(56,189,248,0.12)]
          "
        >
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button
                variant="outline"
                size="icon"
                className="
                  border-border
                  text-foreground
                  hover:bg-accent
                  hover:text-accent-foreground
                "
              >
                <ArrowLeft className="size-4" />
              </Button>
            </Link>

            {/* Logo + Heading */}
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="LeetLab"
                className="
                  w-10 h-10 rounded-xl
                  shadow-md
                  dark:shadow-[0_0_12px_rgba(34,197,94,0.35)]
                "
              />

            <h1
              className="
                absolute left-1/2 -translate-x-1/2
                text-center
                text-xl md:text-2xl font-bold tracking-wide
                pointer-events-none
              "
            >
              <span className="text-[#22C55E]">Welcome</span>{" "}
              <span className="text-sky-500 dark:text-sky-400">
                {user?.firstName}
              </span>
              <span className="text-amber-500">!</span>

              <span className="block text-sm font-medium text-muted-foreground">
                Create a Problem
              </span>
            </h1>
            </div>
          </div>

          {/* Right Side */}
          <ModeToggle />
        </div>

        <div className="mt-6">
          <CreateProblemForm />
        </div>
      </section>

  );
}
