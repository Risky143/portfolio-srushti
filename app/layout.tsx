import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Srushti - UX/UI Designer & Creative Thinker",
    description: "Portfolio of Srushti - UX/UI Designer passionate about creating beautiful and functional digital experiences",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}
