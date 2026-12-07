import { Star } from "./icons";
import { Wordmark } from "./Logo";

/** Hero illustration: a berry plum member card on a blush arc, lit by gold stars. */
export function MemberCardStage({ label = "A berry plum treatwish. membership card" }: { label?: string }) {
  return (
    <div className="stage" role="img" aria-label={label}>
      <div className="member-card">
        <Wordmark />
        <span className="member">MEMBER</span>
      </div>
      <Star className="sparkle" style={{ width: 34, height: 34, right: "12%", top: "12%" }} />
      <Star className="sparkle" style={{ width: 18, height: 18, left: "12%", top: "22%", animationDelay: "1.4s" }} />
      <Star className="sparkle" style={{ width: 14, height: 14, right: "22%", bottom: "16%", animationDelay: "2.6s" }} />
    </div>
  );
}
