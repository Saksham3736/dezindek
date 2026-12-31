/*
 * From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/wicked-elephant-4
 * MIT License, Copyright (c) dexter-st
 */

'use client';

import styles from './GeneratingLoader.module.css';

const LETTERS = ['G', 'e', 'n', 'e', 'r', 'a', 't', 'i', 'n', 'g'];

interface GeneratingLoaderProps {
  className?: string;
}

export function GeneratingLoader({ className = '' }: GeneratingLoaderProps) {
  return (
    <div
      className={`${styles.wrapper} ${className}`.trim()}
      role="status"
      aria-live="polite"
      aria-label="Generating"
    >
      {LETTERS.map((char, idx) => (
        <span key={idx} className={styles.letter} aria-hidden="true">
          {char}
        </span>
      ))}
      <div className={styles.loader} aria-hidden="true" />
    </div>
  );
}
