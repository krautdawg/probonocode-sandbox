// A tiny volunteer rota: shifts with a date, a location, a role and a volunteer.
export function shiftsBetween(shifts, from, to) {
  return shifts.filter((s) => s.date >= from && s.date <= to);
}
