export const sentanceShortener = (sentance?: string, maxLength?: number) => {
  if (!sentance) return sentance;
  let cutToLength = maxLength ?? 18;
  if (sentance.length <= cutToLength) return sentance;
  let newSentance = sentance.substring(0, cutToLength).trim() + "...";
  return newSentance;
};
