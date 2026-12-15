import { Suspense } from "react";
import GameBoy from "@/components/Gameboy";
import Footer from "@/components/Footer";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GameBoy>{children}</GameBoy>
      <Suspense fallback={<Footer.Fallback />}>
        <Footer />
      </Suspense>
    </>
  )
}