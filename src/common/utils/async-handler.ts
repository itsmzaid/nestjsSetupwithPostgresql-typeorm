export const asyncHandler = (fn: (...args: any[]) => Promise<any>) => {
  return (...args: any[]) => {
    fn(...args).catch(args[2]);
  };
};
