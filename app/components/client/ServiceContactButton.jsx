'use client';

import { useInteractive } from './interactive-context';

export default function ServiceContactButton({ message, label, className }) {
  const { setDefaultMessage } = useInteractive();

  const handleClick = () => {
    setDefaultMessage(message);
    window.history.replaceState(null, '', '/#contact');
    document.getElementById('contact')?.scrollIntoView();
  };

  return (
    <button className={className} onClick={handleClick} type="button">
      {label}
    </button>
  );
}
