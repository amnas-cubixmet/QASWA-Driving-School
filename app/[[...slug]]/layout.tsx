import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-malayalam";
import "../style.css";
export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ slug?: string[] }>;
  children: React.ReactNode;
}) {
  return (
    <html lang={(await params).slug?.[0] === "ml" ? "ml" : "en"}>
      <body>{children}</body>
    </html>
  );
}
