import type { Metadata } from "next";
import { Explore } from "./Explore";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Explore",
};

const page = () => {
  return (
    <Suspense>
      <Explore />
    </Suspense>
  );
};

export default page;
