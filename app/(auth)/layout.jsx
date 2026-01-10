import React from "react";

export default function AuthLayout({ children }) {
  return (
    <main className="flex flex-col items-center justify-center h-screen">
      {children}
    </main>
  );
}
