import { Star } from "./icons";
import { Wordmark } from "./Logo";
import { Photo, photoExists } from "./Photo";
import type { PhotoKey } from "@/content/photos";

/** Hero picture: a lifestyle photo (or the blush stage) with the berry plum member card resting on it. */
export function MemberCardStage({ label = "A berry plum treatwish. membership card", photo }: { label?: string; photo?: PhotoKey }) {
  const hasPhoto = photo ? photoExists(photo) : false;
  return (
    <div className={`stage ${hasPhoto ? "stage-photo" : ""}`} role="img" aria-label={label}>
      {photo && hasPhoto && (
        <div className="absolute inset-0">
          <Photo name={photo} priority />
        </div>
      )}
      <div className={`member-card ${hasPhoto ? "member-card-corner" : ""}`}>
        <Wordmark />
        <span className="member">MEMBER</span>
      </div>
      {hasPhoto ? (
        // On a photo, keep sparkles beside the card so they never sit on people's faces.
        <Star className="sparkle" style={{ width: 26, height: 26, right: "4%", bottom: "46%" }} />
      ) : (
        <>
          <Star className="sparkle" style={{ width: 34, height: 34, right: "12%", top: "12%" }} />
          <Star className="sparkle" style={{ width: 18, height: 18, left: "12%", top: "22%", animationDelay: "1.4s" }} />
          <Star className="sparkle" style={{ width: 14, height: 14, right: "22%", bottom: "16%", animationDelay: "2.6s" }} />
        </>
      )}
    </div>
  );
}
