import Logo from "@/components/Logo";
import { RiCopyrightLine } from "@remixicon/react";
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-dev bg-slate-100 p-4">
      <Logo />
      <div className="flex items-center justify-center min-h-[calc(100vh-6rem)] gap-2">
        <Outlet />
      </div>
      <div className="flex justify-center md:justify-start items-center text-gray-600">
            <div className="flex">
           ShopCo. <RiCopyrightLine className="w-4 h-4" />   {`2000 - ${new Date().getFullYear()}`} All rights reserved.
          </div>
      </div>
    </div>
  );
}