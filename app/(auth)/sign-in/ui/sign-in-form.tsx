'use client';

import Button from "@/app/components/ui/button";

const SignInForm = () => {
  return (
    <form className="flex flex-col gap-[16px] w-full p-[24px 0] max-w-[375px]">
      <input type="text" name="mail"/>
      <input type="password" name="password"/>
    <Button>Sign In</Button>
    </form>
  );
};

export default SignInForm;
