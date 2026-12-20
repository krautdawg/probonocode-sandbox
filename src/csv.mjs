const cell = (v) => (/[",\n]/.test(String(v ?? '')) ? `"${String(v).replace(/"/g, '""')}"` : String(v ?? ''));

// Only the first name leaves the rota: surnames and phone numbers stay private.
export function toCsv(shifts) {
  const rows = shifts.map((s) => [s.date, s.location, s.role, s.volunteer?.first ?? ''].map(cell).join(','));
  return ['date,location,role,volunteer', ...rows].join('\n');
}
