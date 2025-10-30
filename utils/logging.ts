export type LogFormatter = (input: { timestamp: Date; message: string }) => string;

export const localeTimeFormatter: LogFormatter = ({ timestamp, message }) => {
  const time = timestamp.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  return `[${time}] ${message}`;
};

export function createLogEntry(message: string) {
  return {
    id: crypto.randomUUID(),
    message,
    timestamp: new Date()
  };
}
