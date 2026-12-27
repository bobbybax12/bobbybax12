import { SiteFooter } from "@/components/SiteFooter";
import { ExploreClient } from "@/components/ExploreClient";

export const metadata = { title: "Explore" };

export default function Explore() {
  return (
    <>
      <main>
        <ExploreClient />
      </main>
      <SiteFooter />
    </>
  );
}
