import type { Metadata } from "next";
import Contact from "@/components/screens/ContactScreen";

export const metadata: Metadata = {
  title: "Contact Me",
};

export default function ContactPage() {
  return <Contact />;
}
