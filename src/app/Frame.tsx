"use client";
import { usePathname } from "next/navigation";
import NavBar from "@/components/NavBar";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import CursorGlow from "@/components/CursorGlow";
export default function Frame({ children }: { children: React.ReactNode }) {
  const home = usePathname() === "/";
  return (
    <>
      {!home && <NavBar />}
      <div
        id="content"
        tabIndex={-1}
        className={home ? "outline-none" : "pt-[4.25rem] outline-none"}
      >
        {children}
      </div>
      {!home && (
        <>
          <WhatsAppWidget />
          <CursorGlow />
        </>
      )}
    </>
  );
}
