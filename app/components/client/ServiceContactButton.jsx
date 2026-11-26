'use client';

import { useInteractive } from './interactive-context';

export default function ServiceContactButton({ message, label, className }) {
  const { setDefaultMessage } = useInteractive();

  return (
    <a href="#contact" className={className} onClick={() => setDefaultMessage(message)}>
      {label}
    </a>
  );
}
