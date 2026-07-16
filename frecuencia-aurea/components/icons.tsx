import React from "react";

// Onda sonora (usado em info + modais)
export function FreqIcon() {
  return (
    <svg viewBox="0 0 44 24" fill="currentColor">
      <rect x="0" y="9" width="3.2" height="6" rx="1.6" />
      <rect x="5.8" y="5" width="3.2" height="14" rx="1.6" />
      <rect x="11.6" y="1" width="3.2" height="22" rx="1.6" />
      <rect x="17.4" y="7" width="3.2" height="10" rx="1.6" />
      <rect x="23.2" y="3" width="3.2" height="18" rx="1.6" />
      <rect x="29" y="8" width="3.2" height="8" rx="1.6" />
      <rect x="34.8" y="4.5" width="3.2" height="15" rx="1.6" />
      <rect x="40.6" y="10" width="3.2" height="4" rx="1.6" />
    </svg>
  );
}

// Conjunto de ícones da oferta (check, x, shield, medal, lock, gift)
export const IC = {
  check: (
    <svg viewBox="0 0 20 20" className="ic">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity=".16" />
      <path d="M6 10.4l2.6 2.6L14 7.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 20 20" className="ic">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity=".16" />
      <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" className="ic">
      <path d="M12 2l8 3v6c0 5-3.5 8.6-8 11-4.5-2.4-8-6-8-11V5l8-3z" fill="currentColor" opacity=".18" />
      <path d="M12 2l8 3v6c0 5-3.5 8.6-8 11-4.5-2.4-8-6-8-11V5l8-3z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 12l2.2 2.2L15.6 9.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  medal: (
    <svg viewBox="0 0 24 24" className="ic">
      <path d="M8.5 3l3.5 5.5L15.5 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="15" r="6.2" fill="currentColor" opacity=".16" />
      <circle cx="12" cy="15" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z" fill="currentColor" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" className="ic">
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.4" fill="currentColor" opacity=".18" />
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 10.5V7.8a4 4 0 018 0v2.7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" className="ic">
      <rect x="4" y="9.5" width="16" height="10.5" rx="1.6" fill="currentColor" opacity=".2" />
      <path d="M4 9.5h16M12 9.5V20" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9.5C10 5.5 6.2 6.6 7.7 8.5c.9 1.2 4.3 1 4.3 1zM12 9.5c2-4 5.8-2.9 4.3-1-.9 1.2-4.3 1-4.3 1z" fill="currentColor" />
    </svg>
  ),
};
