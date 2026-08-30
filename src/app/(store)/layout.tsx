import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function StoreChromeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header variant="solid" />
      <div className="flex-1 pt-16">{children}</div>
      <Footer />
    </div>
  );
}
