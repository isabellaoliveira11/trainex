export type Gender =
  | "Masculino"
  | "Feminino"
  | "Outro"
  | ""
  | string; 

export type Level =
  | "Iniciante"
  | "Intermediário"
  | "Avançado"
  | ""
  | string;

export type Frequency =
  | "2x por semana"
  | "3x"
  | "4x"
  | "5x"
  | "6x"
  | "7x"
  | ""
  | string;

export type Goal =
  | "Emagrecer"
  | "Ganhar Massa"
  | "Definir"
  | "Saúde Geral"
  | "Resistência"
  | ""
  | string;

export type Location =
  | "Academia"
  | "Casa com pesos"
  | "Peso corporal"
  | "Academia + Casa"
  | "Ao ar livre"
  | ""
  | string;

export interface OnboardingData {
  gender: Gender;
  level: Level;
  frequency: Frequency;
  goal: Goal;
  location: Location;
  
  birth_date: string; 
  weight: number | string | ""; 
  height: number | string | "";
}