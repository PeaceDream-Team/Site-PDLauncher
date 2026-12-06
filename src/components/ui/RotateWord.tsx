"use client";

import { useEffect, useState } from "react";

const words = ["更快的", "更方便的", "更有个性的", "更自由的"];

export default function RotateWord() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setShow(false);
      timeout = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setShow(true);
      }, 250);
    }, 2600);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <span
      className={`inline-block text-accent transition-all duration-300 ease-out ${
        show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {words[index]}
    </span>
  );
}
