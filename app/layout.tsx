import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "InnovaSci AI Labs | Intelligence at the Speed of Science",
  description: "Empowering the next era of discovery by integrating precision-engineered AI with empirical scientific research.",
  keywords: ["AI", "Scientific Research", "Virtual Labs", "Education Technology", "Machine Learning"],
  authors: [{ name: "InnovaSci AI Labs" }],
  openGraph: {
    title: "InnovaSci AI Labs",
    description: "Intelligence at the Speed of Science",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
