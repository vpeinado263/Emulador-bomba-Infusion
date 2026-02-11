import Footer from "@/components/organisms/Footer";
import Navigation from "@/components/organisms/Navigation";

const LayoutApp = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  );
};

export default LayoutApp;
