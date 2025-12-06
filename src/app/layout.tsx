import "./globals.css";

import { Providers } from './providers';

export const metadata = {
  title: "My Blog App",
  description: "Blog built with Next.js, Pexels, JSON Placeholder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}

