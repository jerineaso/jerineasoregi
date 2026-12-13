import { useCallback, useEffect, useState } from 'react';

export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const topOffset = id === 'home' ? 120 : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - topOffset;
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
}

export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  const update = useCallback(() => {
    let closestId = null;
    let closestDistance = Infinity;

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const { top } = el.getBoundingClientRect();
      const distance = Math.abs(top);
      if (top <= window.innerHeight * 0.5 && distance < closestDistance) {
        closestDistance = distance;
        closestId = id;
      }
    });

    if (closestId) setActiveId(closestId);
  }, [ids]);

  useEffect(() => {
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [update]);

  return [activeId, setActiveId];
}
