"use client";
import Avatar from "@/app/components/ui/avatar";
import { ROUTES } from "@/app/config/routes";
import Link from "next/link";
import { FC } from "react";

interface AuthNavigationProps {}

const AuthNavigation: FC<AuthNavigationProps> = () => {
  return (
    <div className="">
      <Link href={ROUTES.profile} className="flex items-center gap-[8px]">
        <span className="hidden min-[769px]:block">Helena Hills</span>
        <Avatar width={24} height={24} src="" />
      </Link>
    </div>
  );
};

export default AuthNavigation;
