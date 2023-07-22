export const TryCatch = async (
  tryFunc: (() => void) | (() => Promise<void>),
  catchFunc: ((err?: string) => void) | ((err?: string) => Promise<void>)
) => {
  try {
    await tryFunc();
  } catch (e: any) {
    await catchFunc(e.message);
  }
};
