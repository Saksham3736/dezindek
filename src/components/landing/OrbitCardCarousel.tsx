/*
 * From Uiverse.io by ilkhoeri - https://uiverse.io/ilkhoeri/swift-panda-38
 * MIT License, Copyright (c) ilkhoeri (ilkhoeri)
 */

'use client';

import type { CSSProperties } from 'react';
import styles from './OrbitCardCarousel.module.css';

const ORBIT_COLORS = [
  '142, 249, 252',
  '142, 252, 204',
  '142, 252, 157',
  '215, 252, 142',
  '252, 252, 142',
  '252, 208, 142',
  '252, 142, 142',
  '252, 142, 239',
  '204, 142, 252',
  '142, 202, 252',
];

interface OrbitCardCarouselProps {
  className?: string;
}

export function OrbitCardCarousel({ className = '' }: OrbitCardCarouselProps) {
  const innerStyle = {
    '--quantity': ORBIT_COLORS.length,
  } as CSSProperties;

  return (
    <div className={`${styles.wrapper} ${className}`.trim()} aria-hidden="true">
      <div className={styles.inner} style={innerStyle}>
        {ORBIT_COLORS.map((rgb, index) => {
          const cardStyle = {
            '--index': index,
            '--color-card': rgb,
          } as CSSProperties;

          return (
            <div key={index} className={styles.card} style={cardStyle}>
              <div className={styles.img} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
