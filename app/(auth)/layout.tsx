import { NextPage } from "next";
import Footer from "../components/footer/footer";
import AuthHeader from "../components/header/auth-header";

interface Props {}

const Layout: NextPage<Props> = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <AuthHeader />
      <main className="layout-main">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
