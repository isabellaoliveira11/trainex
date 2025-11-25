// apps/app/src/data/exerciseMap.ts
import { abdominal } from './abdominal';
import { antebraco } from './antebraco';
import { biceps } from './biceps';
import { cardio } from './cardio';
import { costas } from './costas';
import { ombros } from './ombros';
import { peitoral } from './peitoral';
import { pernas } from './pernas';
import { triceps } from './triceps';

export const exerciseMap: Record<string, any[]> = {
  Abdominal: abdominal,
  Antebraço: antebraco,
  Bíceps: biceps,
  Cardio: cardio,
  Costas: costas,
  Ombro: ombros,
  Peitoral: peitoral,
  Pernas: pernas,
  Tríceps: triceps,
};
