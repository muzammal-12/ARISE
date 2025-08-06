import "./globals.css";

export const metadata = {
  title: "ARISE | Advance Research, Innovation, Services & Engineering",
  description: "Empowering industries with Research, Innovation, Services & Engineering",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
