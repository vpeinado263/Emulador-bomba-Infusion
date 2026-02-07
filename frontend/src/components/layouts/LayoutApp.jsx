import Footer from "@/components/organisms/Footer";
import Navigation from "@/components/organisms/Navigation";

const LayoutApp = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 bg-gray-50 py-24">
        <div className="w-full max-w-7xl mx-auto px-6">{children}</div>
      </main>
      <Footer />
    </div>
  );
};

export default LayoutApp;
