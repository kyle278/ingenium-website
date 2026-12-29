export const gaps = {
  ready: "All confirmed",
  scope: "Work scope",
  time: "Start time",
  owner: "Site owner",
  access: "Site access",
  unknown: "Unknown",
};
export const actions = {
  scope: "Sales should attach the latest agreed tasks and exclusions before releasing a job.",
  time: "Have the site supervisor acknowledge any new start time before dispatch.",
  owner: "Assign an area manager and deputy to accept the job or return it with a reason.",
  access: "Ask the area manager to confirm entry arrangements with the site contact before scheduling.",
};
export type Gap = keyof typeof gaps | "";
export type Entry = { sales: Gap; operations: Gap; returned: "" | "yes" | "no" | "unknown"; minutes: string };
export function blank(): Entry[] {
  return Array.from({length: 5}, () => ({sales:"", operations:"", returned:"", minutes:""}));
}
export const example: Entry[] = [
  { sales:"ready", operations:"access", returned:"yes", minutes:"55" },
  { sales:"ready", operations:"ready", returned:"no", minutes:"0" },
  { sales:"owner", operations:"owner", returned:"yes", minutes:"25" },
  { sales:"ready", operations:"access", returned:"yes", minutes:"40" },
  { sales:"ready", operations:"ready", returned:"no", minutes:"0" },
];
export function summarise(rows: Entry[]) {
  const compared = rows.filter(r => r.sales && r.operations && r.sales !== "unknown" && r.operations !== "unknown");
  const outcomes = rows.filter(r => r.returned === "yes" || r.returned === "no");
  const times = rows.filter(r => r.minutes !== "");
  const valid = times.filter(r => /^\d{1,6}$/.test(r.minutes));
  const counts = (Object.keys(actions) as (keyof typeof actions)[]).map(key => ({
    key, count: rows.filter(r => r.operations === key).length
  }));
  const max = Math.max(...counts.map(c => c.count));
  return {
    compared: compared.length, differences: compared.filter(r => r.sales !== r.operations).length,
    outcomes: outcomes.length, accepted: outcomes.filter(r => r.returned === "no").length,
    minutes: valid.reduce((total, r) => total + Number(r.minutes), 0),
    timed: valid.length, invalid: valid.length !== times.length,
    priorities: counts.filter(c => max > 0 && c.count === max),
  };
}
