import type { Metadata } from "next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ContactView } from "@/components/sections/ContactView";

export const metadata: Metadata = {
  title: "Let's talk — clickwise.",
  description:
    "Have a project in mind? Get in touch with Clickwise studio by email or phone.",
};

export default function ContactPage() {
  return (
    <MotionProvider>
      <Navbar />
      <main>
        <ContactView />
      </main>
    </MotionProvider>
  );
}
