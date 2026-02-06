import Footer from "@/components/organisms/Footer";
import Navigation from "@/components/organisms/Navigation";

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 flex items-center justify-center py-24 bg-gray-50">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
