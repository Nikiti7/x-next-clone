import Header from "@/src/components/Header";
import type { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren<unknown>) {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex justify-center px-4 py-8 w-full">{children}</div>
    </div>
  );
}
