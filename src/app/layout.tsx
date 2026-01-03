import "@/styles/globals.css";
import { Layout } from "@/components/layout/Layout";

export const metadata = {
  title: "HPL Healthcare",
  description: "Trusted Healthcare Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
