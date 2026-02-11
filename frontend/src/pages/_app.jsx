import Head from "next/head";
import "@/styles/globals.css";
import { useState, useEffect } from "react";
import SpinnerInicio from "@/components/atoms/SpinnerInicio";
import Seo from "@/components/seo/Seo";
import { DeviceProvider } from "@/contexts/DeviceContext";
import { SelectionProvider } from "@/contexts/SelectionContext";
import LayoutApp from "@/components/layouts/LayoutApp";
import { SoftkeysProvider } from "@/contexts/SoftkeysContext";
export default function App({ Component, pageProps }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        <title>Bomba de Infusión</title>
        <link rel="icon" href="/nurshing.ico" />
      </Head>

      <Seo />

      <DeviceProvider>
        <SelectionProvider>
          <SoftkeysProvider>
            <LayoutApp>
              {loading ? <SpinnerInicio /> : <Component {...pageProps} />}
            </LayoutApp>
          </SoftkeysProvider>
        </SelectionProvider>
      </DeviceProvider>
    </>
  );
}
