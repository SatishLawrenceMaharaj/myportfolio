import "./globals.css";
import { Inter } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Header from "@/components/header";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Satish Maharaj | DevOps Engineer · Cloud & Platform Engineering",
  description: "Portfolio of Satish Maharaj - DevOps Engineer, cloud and platform engineering professional working across AWS, Azure, Infrastructure as Code, CI/CD and software engineering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-[#061126] text-slate-100 antialiased selection:bg-cyan-300 selection:text-[#061126]`}>
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute right-[-8rem] top-[18rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/[.07] blur-[120px]" />
          <div className="absolute bottom-[-12rem] left-[38%] h-[34rem] w-[34rem] rounded-full bg-sky-600/[.07] blur-[130px]" />
          <div className="grid-overlay absolute inset-0 opacity-30" />
        </div>
        <ActiveSectionContextProvider>
          <Header />
          {children}
          <Footer />
        </ActiveSectionContextProvider>
      </body>
    </html>
  );
}
