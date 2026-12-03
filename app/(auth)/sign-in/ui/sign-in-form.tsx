'use client';

const SignInForm = () => {
  return (
    <form className="flex flex-col gap-[16px]">
      <input type="text" name="mail"/>
      <input type="password" name="password"/>
      <button>Sign In</button>
    </form>
  );
};

export default SignInForm;
