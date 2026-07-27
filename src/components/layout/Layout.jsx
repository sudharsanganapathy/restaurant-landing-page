import Header from "./Header/Header";

const Layout = ({ children }) => {
  return (
    <>
      <Header />

      <main className="pt-32">
        {children}
      </main>
    </>
  );
};

export default Layout;