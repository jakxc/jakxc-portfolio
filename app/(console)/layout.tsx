import { Suspense } from "react";
import GameBoy from "@/components/Gameboy";
import Footer, { FooterFallback } from "@/components/Footer";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GameBoy>{children}</GameBoy>
      <Suspense fallback={<FooterFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}