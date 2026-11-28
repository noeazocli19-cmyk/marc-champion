import type { Metadata } from "next";
import { Space_Grotesk, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/portfolio/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Marc NOUGBOAKIN — Enseignant, Musicien & Maître de cérémonie",
  description:
    "Portfolio de Marc NOUGBOAKIN : enseignant d'ICMS et de Religion, musicien, artiste-compositeur, formateur, maître de cérémonie, coordonnateur du Club des Champions et entrepreneur, basé au Bénin.",
  keywords: [
    "Marc NOUGBOAKIN",
    "enseignant",
    "musicien",
    "maître de cérémonie",
    "Bénin",
    "ICMS",
    "Club des Champions",
    "formateur musique",
  ],
  authors: [{ name: "Marc NOUGBOAKIN", url: "mailto:marcherochampion@gmail.com" }],
  icons: {
    icon: "/images/marc-logo.png",
  },
  openGraph: {
    title: "Marc NOUGBOAKIN — Portfolio",
    description:
      "Enseignant, musicien, maître de cérémonie et entrepreneur. Transmettre, inspirer, bâtir demain.",
    type: "website",
    images: ["/images/marc-portrait.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${poppins.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
