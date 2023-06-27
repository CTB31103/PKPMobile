export const capitalizeWords = (value: string) => {
  let split = value.split(' ');
  let allWords = '';

  for (let pc of split) {
    allWords += pc[0].toUpperCase() + pc.substring(1) + ' ';
  }

  return allWords.trim();
};
