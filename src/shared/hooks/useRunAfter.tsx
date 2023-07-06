export const useRunAfter = (
  firstCall: () => void,
  secondCall: () => void,
  waitTime?: number,
) => {
  const runner = () => {
    firstCall();

    setTimeout(() => {
      secondCall();
    }, waitTime ?? 250);
  };

  return runner;
};
