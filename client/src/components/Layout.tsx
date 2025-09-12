import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import EnquiryModal from "./EnquiryModal";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <Navigation />
      <main>{children}</main>
      <Footer />
      <EnquiryModal />
    </div>
  );
}
