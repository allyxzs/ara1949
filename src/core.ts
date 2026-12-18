// ara1949 core: feijoada gathering planner (pure, testable, zero deps).
export interface PlanInput { guests: number; appetite: string; include_offal: boolean; }

export const APPETITE: Record<string, number> = { light: 0.8, regular: 1, hearty: 1.3 };
const MEAT_SHARES: Record<string, number> = {
  charque: 0.32, paio: 0.20, linguica_calabresa: 0.20, costelinha: 0.28,
};
const SIDES_PER_GUEST_G: Record<string, number> = {
  rice_dry: 80, couve: 60, farofa: 35, vinagrete: 50, torresmo: 40,
};
const round2 = (x: number): number => Math.round(x * 100) / 100;
const round1 = (x: number): number => Math.round(x * 10) / 10;

export function compute(input: PlanInput) {
  const mult = APPETITE[input.appetite];
  if (mult === undefined) throw new Error("appetite must be light, regular or hearty");
  if (!Number.isFinite(input.guests) || input.guests < 2 || input.guests > 100)
    throw new Error("guests must be between 2 and 100");
  const beans_dry_kg = round2((90 * mult * input.guests) / 1000);
  const meats_total_kg = (260 * mult * input.guests) / 1000;
  const meats_kg: Record<string, number> = {};
  const baseShare = input.include_offal ? 0.88 : 1;
  for (const [name, share] of Object.entries(MEAT_SHARES))
    meats_kg[name] = round2(meats_total_kg * share * baseShare);
  if (input.include_offal) meats_kg.pe_e_orelha = round2(meats_total_kg * 0.12);
  const sides: Record<string, number> = {};
  for (const [name, per] of Object.entries(SIDES_PER_GUEST_G))
    sides[name + "_kg"] = round2((per * mult * input.guests) / 1000);
  sides.oranges_units = Math.ceil(0.5 * mult * input.guests);
  const warnings = ["soak_beans", "desalt_meats"];
  if (input.include_offal) warnings.push("offal_optional");
  if (input.guests > 30) warnings.push("big_gathering");
  return {
    guests: input.guests,
    appetite: input.appetite,
    beans_dry_kg,
    meats_kg,
    sides,
    pot_l: round1(input.guests * 0.9 * mult),
    timeline: [
      "day_before: soak beans 12h, desalt meats with water changes",
      "morning: brown meats, start beans with bay leaves",
      "midday: join meats and beans, simmer low and slow",
      "before_serving: rice, couve, farofa, vinagrete, orange slices",
      "serve: rest the pot 15 min, torresmo on top",
    ],
    warnings,
  };
}

export function demoInput(): PlanInput {
  return { guests: 10, appetite: "hearty", include_offal: false };
}

export function chartData(): { label: string; value: number }[] {
  const demo = compute(demoInput());
  const meats = Object.values(demo.meats_kg).reduce((a, b) => a + b, 0);
  return [
    { label: "black beans dry", value: demo.beans_dry_kg },
    { label: "meats", value: round2(meats) },
    { label: "rice dry", value: demo.sides.rice_dry_kg },
    { label: "couve", value: demo.sides.couve_kg },
    { label: "farofa", value: demo.sides.farofa_kg },
    { label: "vinagrete", value: demo.sides.vinagrete_kg },
    { label: "torresmo", value: demo.sides.torresmo_kg },
  ].sort((a, b) => b.value - a.value);
}
