import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fayza Khan | Data Analyst, Data Science & GenAI Portfolio",
  description:
    "Interactive 3D & Terminal-enabled portfolio of Fayza Khan — Data Analyst, Data Science Enthusiast & GenAI Explorer from Bhopal, India. From Commerce and Business Operations to Data Analytics, Data Science, and Generative AI.",
  keywords: [
    "Fayza Khan",
    "Data Analyst",
    "Data Science",
    "Generative AI",
    "Power BI",
    "Python",
    "SQL",
    "LangChain",
    "Bhopal",
    "Portfolio",
  ],
  openGraph: {
    title: "Fayza Khan | Data Analyst & GenAI Portfolio",
    description:
      "Combining Data Analytics, Artificial Intelligence, Machine Learning, and Business Understanding to solve real-world problems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-slate-200 selection:bg-cyan-500/30">
        {children}
      </body>
    </html>
  );
}
