import { runRegex } from '../../lib/regex';

self.onmessage = (event: MessageEvent<{ pattern: string; flags: string; text: string }>) => {
  const { pattern, flags, text } = event.data;
  self.postMessage(runRegex(pattern, flags, text));
};
