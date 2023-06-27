export const sentanceShortener = (sentance?: string, maxLength?: number) => {
  if (!sentance) return sentance;
  let cutToLength = maxLength ?? 18;

  let newSentance = sentance.substring(0, cutToLength) + '...';
  return newSentance;
};
