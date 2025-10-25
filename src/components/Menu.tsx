"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MENU } from "./menu.data";
import { MenuItem } from "./MenuItem";
import { match } from "path-to-regexp";

const Menu = () => {
  const pathname = usePathname();
  // const segment = useSelectedLayoutSegment();

  // console.log('pathname', pathname);
  // console.log('segment', segment);

  return (
    <div>
      <nav className="flex gap-6">
        {MENU.map((menuItem) => (
          <MenuItem
            key={menuItem.name}
            menuItem={menuItem}
            isActive={!!match(menuItem.href)(pathname)}
          />
        ))}
      </nav>
    </div>
  );
};

export default Menu;
