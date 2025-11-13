'use client';

import { useState } from 'react';

interface LinkButtonProps {
  title: string;
  href: string;
}

export default function LinkButton({ title, href }: LinkButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block text-center py-6 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        className="text-xl md:text-2xl font-bold transition-all duration-300"
        style={{
          color: isHovered ? '#FF0000' : 'var(--foreground)',
          transform: isHovered ? 'scale(1.03)' : 'scale(1)',
          display: 'inline-block',
        }}
      >
        {title}
      </span>
    </a>
  );
}

