/** Formats ticket numbers compactly: [1,2,3,7] -> "#1–3, #7". */
export function ticketRanges(nums: number[]): string {
  const s = [...nums].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const start = s[i]!;
    while (i + 1 < s.length && s[i + 1] === s[i]! + 1) i++;
    out.push(start === s[i] ? `#${start}` : `#${start}–${s[i]}`);
  }
  return out.join(", ");
}
