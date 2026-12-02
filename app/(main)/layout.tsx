import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SupportButton from "@/components/layout/SupportButton";
import { Suspense } from "react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<div className="h-20" />}>
        <Navbar />
      </Suspense>
      <main className="min-h-[70vh]">{children}</main>
      <Footer />
      <SupportButton />
    </>
  );
}
