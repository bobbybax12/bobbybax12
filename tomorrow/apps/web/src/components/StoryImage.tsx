import type { Story } from "@/data/mock";

// A story's picture. Uses the story's image when it has one; otherwise a
// sky plate from the brand's own generated clouds, so nothing is ever
// passed off as a photograph of the event.
export function StoryImage({ story, className = "" }: { story: Pick<Story, "image" | "tone">; className?: string }) {
  if (story.image) {
    return <span className={`simg ${className}`} style={{ backgroundImage: `url(${story.image})` }} role="img" aria-label="" />;
  }
  return (
    <span className={`simg simg-sky simg-t${story.tone} ${className}`} aria-hidden="true">
      <i />
    </span>
  );
}
