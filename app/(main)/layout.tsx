import { NextPage } from "next";
import MainHeader from "../components/header/main-header";
import Footer from "../components/footer/footer";

interface Props {}

const Layout: NextPage<Props> = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <MainHeader />
      <main className="layout-main">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
