import { useMemo } from 'react';

const MS_PER_YEAR = 1000 * 60 * 60 * 24 * 365.2425;

export function useExperienceYears(startDate) {
  return useMemo(() => {
    const elapsed = Date.now() - new Date(startDate).getTime();
    return (elapsed / MS_PER_YEAR).toFixed(1);
  }, [startDate]);
}
