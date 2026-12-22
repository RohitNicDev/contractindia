import { useRef, useState } from "react";
import { motion } from "framer-motion";

export function OtpInput({ length = 6, onCodeChange, disabled, compact }) {
  const dense = Boolean(compact);
  const [digits, setDigits] = useState(() => Array(length).fill(""));
  const inputsRef = useRef([]);

  const emit = (next) => {
    setDigits(next);
    onCodeChange?.(next.join(""));
  };

  const focusAt = (i) => {
    const el = inputsRef.current[Math.max(0, Math.min(i, length - 1))];
    el?.focus();
    el?.select();
  };

  const handleChange = (index, raw) => {
    const enteredDigits = raw.replace(/\D/g, "");
    if (!enteredDigits) {
      const next = [...digits];
      next[index] = "";
      emit(next);
      return;
    }

    const next = [...digits];
    const digitsToApply = enteredDigits.slice(0, length - index);
    for (let offset = 0; offset < digitsToApply.length; offset++) {
      next[index + offset] = digitsToApply[offset];
    }
    emit(next);
    focusAt(Math.min(index + digitsToApply.length, length - 1));
  };

  const onKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        emit(next);
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        emit(next);
        focusAt(index - 1);
      }
      e.preventDefault();
    }
    if (e.key === "ArrowLeft" && index > 0) focusAt(index - 1);
    if (e.key === "ArrowRight" && index < length - 1) focusAt(index + 1);
  };

  const onPaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!text) return;
    const next = [...digits];
    for (let i = 0; i < length; i++) next[i] = text[i] ?? "";
    emit(next);
    focusAt(Math.min(text.length, length) - 1);
  };

  return (
    <div
      className={
        dense
          ? "mx-auto grid w-full max-w-[13.25rem] grid-cols-6 gap-1"
          : "flex justify-center gap-2 sm:gap-3"
      }
    >
      {digits.map((d, i) => (
        <motion.div
          key={i}
          className={dense ? "min-w-0" : ""}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <input
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={length}
            disabled={disabled}
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={onPaste}
            onFocus={(e) => e.target.select()}
            className={`rounded-lg border-2 text-center font-black text-[var(--auth-text-input)] outline-none transition-all focus:border-[var(--auth-input-border-focus)] focus:ring-1 focus:ring-[var(--auth-input-ring)] ${dense ? "h-10 w-full min-w-0 text-base" : "h-12 w-10 text-lg sm:h-14 sm:w-12 sm:text-xl"}`}
            style={{
              background: "var(--auth-field-bg)",
              borderColor: "var(--auth-input-border)",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
