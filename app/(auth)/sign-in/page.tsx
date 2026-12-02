import { NextPage } from "next";
import SignInForm from "./ui/sign-in-form";
import Link from "next/link";
import { ROUTES } from "@/app/config/routes";

interface Props {}

const SignInPage: NextPage<Props> = ({}) => {
  return (
    <div className="m-auto flex flex-col justify-center items-center gap-[24px] h-full">
      <div className="w-[221px] flex flex-col gap-[2px]">
        <h1 className="font-semibold text-center leading-[28px] text-[18px]">
          Sign in into an account
        </h1>
        <span className="text-center leading-[20px]">
          Enter your email and password to sign up for this app
        </span>
      </div>
      
      <SignInForm />

      <span className="text-center">
        Forgot to create an account?{" "}
        <Link href={ROUTES.signup} className="underline">
          Sign up
        </Link>
      </span>
    </div>
  );
};

export default SignInPage;
