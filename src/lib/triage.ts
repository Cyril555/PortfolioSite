/** Hero mini game: rank four arrivals by urgency. Simplified teaching cases, not clinical guidance. */
export interface Patient {
  id: string;
  who: string;
  complaint: string;
  vitals: string;
  /** Why this patient sits where they do in the clinician's order. */
  why: string;
}

/** Each shift lists its patients in the correct order, most urgent first. */
export const SHIFTS: Patient[][] = [
  [
    { id: "a1", who: "71, man", complaint: "Chest pain spreading to the jaw, clammy", vitals: "BP 84/50 · HR 124", why: "Likely heart attack with shock" },
    { id: "a2", who: "33, woman", complaint: "Sudden “worst headache of my life”", vitals: "Alert · BP 150/90", why: "Possible brain bleed: needs a scan now" },
    { id: "a3", who: "19, man", complaint: "Cut forearm, bleeding controlled", vitals: "Observations normal", why: "Needs stitches, but stable" },
    { id: "a4", who: "52, woman", complaint: "Sore throat for three days, eating fine", vitals: "Temp 37.6", why: "Minor illness, safe to wait" },
  ],
  [
    { id: "b1", who: "4, boy", complaint: "Drooling, noisy breathing, sitting forward", vitals: "Stridor · anxious", why: "Airway at risk: always first" },
    { id: "b2", who: "80, woman", complaint: "Fever and new confusion", vitals: "Temp 39.1 · HR 120 · BP 96/58", why: "Signs of sepsis: antibiotics within the hour" },
    { id: "b3", who: "45, man", complaint: "Loin pain coming in waves, 8/10", vitals: "Observations stable", why: "Likely kidney stone: pain relief, then tests" },
    { id: "b4", who: "28, woman", complaint: "Itchy rash for two weeks, otherwise well", vitals: "Observations normal", why: "Can be seen in primary care" },
  ],
  [
    { id: "c1", who: "60, man", complaint: "Slurred speech, weak right arm, began 40 min ago", vitals: "BP 170/95", why: "Stroke inside the treatment window" },
    { id: "c2", who: "30, woman, 34 weeks pregnant", complaint: "Headache and blurred vision", vitals: "BP 165/110", why: "Possible pre-eclampsia: urgent review" },
    { id: "c3", who: "50, woman", complaint: "Fell on outstretched hand, wrist deformed", vitals: "Observations normal", why: "Likely fracture: X-ray and splint" },
    { id: "c4", who: "35, man", complaint: "Back pain for five days, walking normally", vitals: "No red flags", why: "Simple back pain, safe to wait" },
  ],
];

/** A stable shuffle, so server and browser render the same order. */
export function shuffled(patients: Patient[], seed: number) {
  return [...patients].sort((a, b) => ((a.id.charCodeAt(1) * 7 + seed * 13) % 11) - ((b.id.charCodeAt(1) * 7 + seed * 13) % 11) || a.id.localeCompare(b.id));
}

export function verdict(correct: number) {
  if (correct === 4) return "Spot on. That's the order a senior clinician would choose.";
  if (correct >= 2) return "Close. Triage is about spotting the one who can't wait.";
  return "Tricky shift. Here's how a clinician would have ranked them.";
}
