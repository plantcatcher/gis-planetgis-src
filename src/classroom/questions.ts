export interface Question {
  ask: string;
  choices: [string, string, string];
  correct: number;
  why: string;
}

export interface Experiment {
  guess: Question;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  start: number;
  goal: string;
  reached: (value: number) => boolean;
  read: (value: number) => string;
  quiz: Question;
  review: Question;
  note: string;
  source?: [label: string, url: string];
}

export const q = (ask: string, choices: Question['choices'], correct: number, why: string): Question => ({
  ask,
  choices,
  correct,
  why,
});
