import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BulletinBar from "@/components/BulletinBar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: {
    default: "Rana Pratap Hr Sec School, Ghaziabad",
    template: "%s | Rana Pratap Hr Sec School",
  },
  description:
    "Rana Pratap Higher Secondary School, Lohia Nagar, Ghaziabad. A co-educational, English-medium day school following the CBSE pattern for Nursery to Class 10, established in 1982.",
  keywords: [
    "Rana Pratap Hr Sec School",
    "Rana Pratap Higher Secondary School Ghaziabad",
    "school in Lohia Nagar Ghaziabad",
    "English medium school Ghaziabad",
    "CBSE pattern school Ghaziabad",
    "Nursery to Class 10 school Ghaziabad",
    "school admission Ghaziabad",
  ],
  openGraph: {
    type: "website",
    siteName: "Rana Pratap Hr Sec School, Ghaziabad",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;0,14..32,800;1,14..32,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <BulletinBar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
