import "./globals.css";

export const metadata = {
  title: "Snippy — links with a little more life",
  description: "A thoughtful little home for your links. Shorten, organize, and share with Snippy.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
