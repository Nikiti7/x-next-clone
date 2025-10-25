"use client";

import { useParams } from "next/navigation";
import React from "react";

const Profile = () => {
  const params = useParams<{ username: string }>();
  return <div>Profile @{params.username}</div>;
};

export default Profile;
