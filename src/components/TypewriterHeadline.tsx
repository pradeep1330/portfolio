/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";

export default function TypewriterHeadline() {
  const titles = ["Full-Stack Developer", "AI Engineer", "MERN Stack Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === titles[index].length + 1 && !reverse) {
      const wait = setTimeout(() => {
        setReverse(true);
      }, 2500);
      return () => clearTimeout(wait);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 75);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  return (
    <span className="text-xl md:text-2xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet font-semibold tracking-wide border-r-2 border-brand-cyan/80 pr-1 animate-pulse">
      {titles[index].substring(0, subIndex)}
    </span>
  );
}
