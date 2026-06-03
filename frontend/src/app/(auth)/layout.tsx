// import { AccessibilityBar } from "@/components/marketing/accessibility-bar";
import { SiteHeader } from "@/components/marketing/site-header";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* <AccessibilityBar /> */}
      <SiteHeader />
      <div className="flex min-h-[calc(100vh-8rem)] flex-1 items-center justify-center bg-surface px-4 py-12">
        {children}
      </div>
    </>
  );
}
