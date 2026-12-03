"use client";

import EmailIcon from "@/app/components/ui/icons/mail.svg";
import KeyboardIcon from "@/app/components/ui/icons/keyboard.svg";
import Button from "@/app/components/ui/button";
import Input from "@/app/components/ui/input";

const SignInForm = () => {
  return (
    <form className="flex flex-col gap-[24px] w-full p-[0_18px] max-w-[375px]">
      <div className="flex flex-col gap-[16px]">
        <Input
          type="email"
          placeholder="Enter email"
          name="email"
          title="Email"
          icon={<EmailIcon />}
        />
        <Input
          type="password"
          placeholder="Enter password"
          name="password"
          title="Password"
          icon={<KeyboardIcon />}
        />
      </div>
      <Button>Sign In</Button>
    </form>
  );
};

export default SignInForm;
