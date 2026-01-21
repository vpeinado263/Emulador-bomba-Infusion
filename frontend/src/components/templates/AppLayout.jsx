import { DeviceProvider } from "@/contexts/DeviceContext";
import Footer from "../organisms/Footer";
import Navigation from "../organisms/Navigation";
import DeviceLayout from "./DeviceLayout";

const AppLayout = () => {
  return (
    <DeviceProvider>
      <div className="min-h-screen flex flex-col">
        {/* Navbar */}
        <Navigation />

        <main className="flex-1 flex items-center justify-center py-24 bg-gray-50">
          <div className="w-full max-w-6xl flex justify-center">
            <DeviceLayout />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </DeviceProvider>
  );
};

export default AppLayout;
