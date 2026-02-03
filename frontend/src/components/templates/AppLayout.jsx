import { DeviceProvider } from "@/contexts/DeviceContext";
import Footer from "../organisms/Footer";
import Navigation from "../organisms/Navigation";


const AppLayout = () => {
  return (
    <DeviceProvider>
      <div className="min-h-screen flex flex-col">
        {/* Navbar */}
        <Navigation />
        {/* Footer */}
        <Footer />
      </div>
    </DeviceProvider>
  );
};

export default AppLayout;
