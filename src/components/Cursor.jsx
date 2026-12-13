import { useEffect, useRef } from 'react';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const move = (event) => {
      const node = ref.current;
      if (!node) return;
      node.style.left = `${event.x + 10}px`;
      node.style.top = `${event.y + 10}px`;
    };
    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, []);

  return <div ref={ref} className="cursor d-none d-lg-block" />;
}
