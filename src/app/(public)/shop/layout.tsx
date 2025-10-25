import React, { type PropsWithChildren } from "react";
import ShopMenu from "./ShopMenu";

const layout = ({ children }: PropsWithChildren<unknown>) => {
  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      <ShopMenu />
      {children}
    </div>
  );
};

export default layout;
