import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/Footer";
import ModalProvider from "@/providers/modal-provider";
import { Outfit, Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const spaceGroteskHeading = Space_Grotesk({subsets:['latin'],variable:'--font-heading'});

const outfit = Outfit({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = { title: { default: "FORMA — Considered goods for everyday living", template: "%s | FORMA" }, description: "Thoughtful essentials for the spaces you live in and the moments you make." };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="en" className={cn("font-sans", outfit.variable, spaceGroteskHeading.variable)}><body suppressHydrationWarning><ModalProvider><Navbar />{children}<Footer /></ModalProvider></body></html>; }
