/**
 * Takes in an object and optionally keys to ignore
 *
 * checks if object is undefined and returns true so
 *
 * checks if object is a string and returns true if string is length 0
 *
 * checks if object is a boolean and returns true if boolean is false
 *
 * checks if object is a number and returns true if number is 0
 *
 * checks if object is a number and returns true if number is 0
 */
export const isEmpty = (object?: any, ignoreKeys?: string[]) => {
  // console.log(object);
  // console.log(typeof object);
  // console.log();

  if (typeof object === 'undefined' || object == undefined) return true;

  if (typeof object === 'string' && object.length == 0) return true;

  if (typeof object === 'boolean' && object == false) return true;

  if (typeof object === 'number' && object == 0) return true;

  if (typeof object === 'object' && object == 0)
    for (let key in object) {
      let value = object[key];

      if (ignoreKeys?.includes(key)) continue;

      if (isEmpty(value)) return true;
    }

  return false;
};
