export const parseArgs = (): {
  status: "start" | "connect";
  port?: number;
  url?: string;
} => {
  const args = process.argv.slice(2);
  return {
    status: args[0] as any,
    ...(args[0] == "start"
      ? { port: args[1] ? parseInt(args[1]) : undefined }
      : { url: args[1] }),
  };
};
