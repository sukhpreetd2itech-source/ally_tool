import { AccessibilityBar } from "@/components/marketing/accessibility-bar";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AccessibilityBar />
      <SiteHeader />
      <main id="main-content" className="flex-1 bg-surface">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
