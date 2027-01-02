import { useEffect, useRef, useState } from 'react';

/**
 * Đồng hồ bấm giờ nhẹ cho mini-game (cập nhật mỗi 100ms khi đang chơi, tự dọn khi dừng).
 * Tách khỏi component file để giữ Fast Refresh hoạt động chuẩn.
 */
export function useGameTimer(running: boolean, resetKey: string | number) {
  const startRef = useRef<number>(Date.now());
  const elapsedRef = useRef<number>(0);
  const prevResetKeyRef = useRef<string | number>(resetKey);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (prevResetKeyRef.current !== resetKey) {
      prevResetKeyRef.current = resetKey;
      elapsedRef.current = 0;
      setElapsedMs(0);
    }
    if (!running) return;
    startRef.current = Date.now() - elapsedRef.current;
    const id = window.setInterval(() => {
      const next = Date.now() - startRef.current;
      elapsedRef.current = next;
      setElapsedMs(next);
    }, 100);
    return () => window.clearInterval(id);
  }, [running, resetKey]);

  return { elapsedMs };
}
