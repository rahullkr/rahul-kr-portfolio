import "@fontsource-variable/manrope";
import "./style.css";
const title = "Rahul Kumar — Freelance Web Developer";
const description =
  "Hire Rahul Kumar for web apps, API integrations and database performance fixes. Explore selected projects or discuss your brief on Upwork.";
export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["https://rahullkr.github.io/rahul-kr-portfolio/rahul.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
