import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ExploreClient } from "@/components/ExploreClient";

export const metadata = { title: "Explore" };

export default function Explore() {
  return (
    <>
      <SiteHeader />
      <main>
        <ExploreClient />
      </main>
      <SiteFooter />
    </>
  );
}
