'use client';
import { useEffect, useState } from 'react';

// Hitung mundur tampilan saja; batas sebenarnya ditegakkan database.
export default function Countdown({ until, doneText = 'kedaluwarsa', prefix = '' }) {
  const [left, setLeft] = useState(() => Math.max(0, Math.ceil((until - Date.now()) / 1000)));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, Math.ceil((until - Date.now()) / 1000))), 1000);
    return () => clearInterval(t);
  }, [until]);
  if (left <= 0) return <span>{doneText}</span>;
  const m = Math.floor(left / 60), s = String(left % 60).padStart(2, '0');
  return <span>{prefix}{m}:{s}</span>;
}
