import { describe, expect, it } from "vitest";

import { localeTimeFormatter } from "./logging";

describe("localeTimeFormatter", () => {
  it("formats messages with a 24-hour timestamp prefix", () => {
    const sampleDate = new Date("2024-06-01T15:23:45Z");
    const formatted = localeTimeFormatter({
      timestamp: sampleDate,
      message: "Sample event"
    });

    expect(formatted).toMatch(/^\[\d{2}:\d{2}:\d{2}\] Sample event$/);
  });
});
