import "../../styles/bootstrap.min.css";
import "../../styles/animate.min.css";
import "../../styles/remixicon.css";
import "../../styles/flaticon.css";
import "react-accessible-accordion/dist/fancy-example.css";
import "swiper/css";
import "swiper/css/bundle";
// Navbar CSS
import "../../styles/navbar.css";
// Footer CSS
import "../../styles/footer.css";
// Globals CSS
import "../../styles/globals.css";
// Responsive CSS
import "../../styles/responsive.css";

import AosAnimation from "@/components/Layouts/AosAnimation";
import ScrollToTop from "@/components/Layouts/ScrollToTop";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

const dm_sans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Teza - React Nextjs Creative Agency Template",
  description: "React Nextjs Creative Agency Template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dm_sans.className}>
        {children}

        <AosAnimation />

        <ScrollToTop />
      </body>
    </html>
  );
}
