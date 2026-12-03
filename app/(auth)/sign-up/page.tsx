import { NextPage } from "next";
import Link from "next/link";
import { ROUTES } from "@/app/config/routes";
import SignUpForm from "./ui/sign-up-form";

interface Props {}

const SignInPage: NextPage<Props> = ({}) => {
  return (
    <div className="m-auto flex flex-col justify-center items-center gap-[24px] h-full">
      <div className="w-[221px] flex flex-col gap-[2px]">
        <h1 className="font-semibold text-center leading-[28px] text-[18px]">
          Create an account
        </h1>
        <span className="text-center leading-[20px]">
          Enter your email and password to sign in into this app
        </span>
      </div>

      <SignUpForm />

      <span className="max-w-[327px] text-center text-[12px] leading-[18px] text-(--color-muted) font-(family-name:--font-family-secondary)">
        By clicking continue, you agree to our{" "}
        <span className="text-(--color-primary)">Terms of Service</span> and{" "}
        <span className="text-(--color-primary)">Privacy Policy</span>
      </span>
      <span className="text-center">
        Already have an account?{" "}
        <Link href={ROUTES.signin} className="underline">
          Sign in
        </Link>
      </span>
    </div>
  );
};

export default SignInPage;
