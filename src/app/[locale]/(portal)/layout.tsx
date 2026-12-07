import { PortalBar } from "@/components/layout/PortalBar";

/** The signed-in area: its own slim bar, no public navigation or footer. */
export default function PortalLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <PortalBar />
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  );
}
