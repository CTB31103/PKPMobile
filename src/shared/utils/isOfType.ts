/**
 * Generic Type must be an object no other type
 */
export const isOfType = <T extends Object>(
  val: any,
  guard: T,
  strict: boolean = false
) => {
  if (typeof val !== "object") return false;

  let maxKeys = Object.keys(guard).length;

  let foundKeys = 0;

  for (let key in val) {
    // console.log(`${key}: ${key in guard}`);
    if (key in guard) foundKeys += 1;
    // console.log();
  }

  if (foundKeys < maxKeys) return false;

  if (strict && foundKeys !== maxKeys) return false;

  return true;
};
