import { Metadata } from "next";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "Flávio Henrique | Full-Stack Developer",
  description:
    "Full-stack developer building web and mobile products with React, Next.js, React Native, Node.js, TypeScript, and AWS.",
  keywords: [
    "Flávio Henrique",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "TypeScript",
    "AWS",
  ],
  icons: ["/FHMS.ico"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
