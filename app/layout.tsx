import "@fontsource-variable/manrope";
import "./style.css";
const title = "Rahul Kumar — Software Engineer";
const description =
  "Java and Spring Boot engineer in Pune. Explore my backend systems, developer tools and work at Tata Consultancy Services.";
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
