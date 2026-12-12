import { startEmailWorker } from "../utils/mail";

let stop: (() => void) | null = null;

export default function workerPlugin() {
  void startEmailWorker().then((s) => { stop = s; });
  const shutdown = () => {
    stop?.();
    setTimeout(() => process.exit(0), 4000).unref();
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}