import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Simple OAuth App",
    description: "Sign in with GitHub",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
