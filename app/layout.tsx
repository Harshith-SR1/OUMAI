import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "OUMAI - Advanced Agentic Core",
    description: "Next-Generation Intelligence System powered by Aegis Sentinel, Architect, Harvest, and Vitality.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-dark text-gray-100 min-h-screen overflow-x-hidden relative`}>
                {/* Cyberpunk Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e51a_1px,transparent_1px),linear-gradient(to_bottom,#4f46e51a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0 pointer-events-none"></div>
                <Navbar />
                <main className="relative z-10">{children}</main>
            </body>
        </html>
    );
}
