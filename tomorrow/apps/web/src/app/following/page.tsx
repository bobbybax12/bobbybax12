import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FollowingList } from "@/components/FollowingList";

export const metadata = { title: "Following" };

export default function Following() {
  return (
    <>
      <main>
        <div className="page-sky">
          <div className="clouds" aria-hidden="true">
            <span className="cloud cloud-b" />
          </div>
          <SiteHeader />
          <div className="wrap page-head">
            <h1>Following</h1>
            <p>Stories you’ve asked us to keep watching. We note what changed since you last looked.</p>
          </div>
        </div>
        <div className="wrap page-body">
          <h2 className="section-h">Your stories</h2>
          <FollowingList />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
