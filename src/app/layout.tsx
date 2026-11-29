import type { Metadata } from "next";
import { DM_Serif_Display, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReservationProvider from "@/components/reservation/ReservationProvider";
import { CartProvider } from "@/components/CartContext";
import FloatingCart from "@/components/FloatingCart";
import EmailCapture from "@/components/EmailCapture";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Crave Kenya | Restaurant in Kilimani, Nairobi",
  description:
    "Experience the calm, relaxing atmosphere of Crave Kenya. Enjoy our famous Beef BBQ Sandwich, Grilled Steaks, and Passion Mojitos. Located in Zarafa Towers, Kilimani.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <ReservationProvider>
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
            <FloatingCart />
            <EmailCapture /> {/* <--- THIS WAS MISSING */}
          </ReservationProvider>
        </CartProvider>
      </body>
    </html>
  );
}