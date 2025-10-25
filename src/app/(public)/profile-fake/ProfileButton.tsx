"use client";

import { PAGES } from "@/src/config/pages.config";
import { useRouter } from "next/navigation";
import React from "react";

const ProfileButton = () => {
  const router = useRouter();
  return <button onClick={() => router.push(PAGES.HOME)}>Go to home</button>;
};

export default ProfileButton;
