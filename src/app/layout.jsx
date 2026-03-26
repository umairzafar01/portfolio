import "./globals.css";

export const metadata = {
  title: "Muhammad Umair Rana | Portfolio",
  description:
    "Portfolio of Muhammad Umair Rana — AI/ML, Data Science, Web & App Development projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-slate-950 text-white antialiased"
      >
        {children}
      </body>
    </html>
  );
}

