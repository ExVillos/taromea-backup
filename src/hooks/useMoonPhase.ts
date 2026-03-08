import { useMemo } from 'react';
import { getCurrentMoonPhase, getMoonIllumination, MoonPhaseInfo } from '@/utils/moonPhaseUtils';

export interface MoonPhaseData {
  phase: MoonPhaseInfo;
  illumination: number;
}

export function useMoonPhase(): MoonPhaseData {
  // Calculate moon phase (pure JS, no API needed)
  // Using useMemo to avoid recalculating on every render
  const moonData = useMemo(() => {
    return {
      phase: getCurrentMoonPhase(),
      illumination: getMoonIllumination()
    };
  }, []);
  
  return moonData;
}
