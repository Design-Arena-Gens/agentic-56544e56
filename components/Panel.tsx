"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./Panel.module.css";
import {
  createLogEntry,
  localeTimeFormatter
} from "@/utils/logging";

const CONFIG = {
  uiTitle: "Album Automation UI",
  logTitle: "Log"
};

type LogEntry = ReturnType<typeof createLogEntry>;

export function Panel() {
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [isClosed, setIsClosed] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const appendLog = useCallback((message: string) => {
    setLogEntries((prev) => [...prev, createLogEntry(message)]);
  }, []);

  const logText = useMemo(
    () =>
      logEntries
        .map((entry) => localeTimeFormatter({
          timestamp: entry.timestamp,
          message: entry.message
        }))
        .join("\n"),
    [logEntries]
  );

  useEffect(() => {
    if (!isClosed) {
      appendLog("UI panel is now visible.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!textareaRef.current) {
      return;
    }
    textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
  }, [logText, isClosed]);

  const handleStart = () => {
    appendLog("Start button clicked. ScriptUI is working.");
    if (typeof window !== "undefined") {
      window.alert("Start button clicked. ScriptUI is working.");
    }
  };

  const handleClose = () => {
    setIsClosed(true);
    appendLog("Panel closed by user.");
  };

  const handleReopen = () => {
    setIsClosed(false);
    appendLog("Panel reopened.");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.window}>
        <header className={styles.header}>
          <h1 className={styles.title}>{CONFIG.uiTitle}</h1>
        </header>

        <div className={styles.content}>
          <div className={styles.statusRow}>
            <span className={styles.statusIcon} aria-hidden="true">
              ✅
            </span>
            <span className={styles.statusLabel}>ScriptUI Loaded!</span>
          </div>

          {!isClosed ? (
            <>
              <div className={styles.buttonGroup}>
                <button className={styles.primaryButton} onClick={handleStart}>
                  Start Processing
                </button>
                <button className={styles.secondaryButton} onClick={handleClose}>
                  Close
                </button>
              </div>

              <section className={styles.logPanel} aria-label={CONFIG.logTitle}>
                <div className={styles.logHeader}>{CONFIG.logTitle}</div>
                <textarea
                  ref={textareaRef}
                  className={styles.logArea}
                  value={logText}
                  readOnly
                  aria-live="polite"
                  aria-label="Log output"
                />
              </section>
            </>
          ) : (
            <div className={styles.closedState}>
              <p className={styles.closedMessage}>
                Panel closed. Press “Reopen Panel” to continue.
              </p>
              <button className={styles.primaryButton} onClick={handleReopen}>
                Reopen Panel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
