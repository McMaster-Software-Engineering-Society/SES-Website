// A month is "YYYY-MM".
export const addMonths = (month: string, count: number) => {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 7);
};

// One cell per grid square, Sunday first. null pads the days before the 1st.
export const monthCells = (month: string): (string | null)[] => {
  const blanks = new Date(`${month}-01T00:00:00Z`).getUTCDay();
  const [year, number] = month.split("-").map(Number);
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  return [
    ...Array<null>(blanks).fill(null),
    ...Array.from(
      { length },
      (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`,
    ),
  ];
};

// Every month from the earliest to the latest of the given months.
export const monthsSpanning = (months: string[]) => {
  const sorted = [...months].sort();
  const span: string[] = [];
  for (
    let month = sorted[0];
    month <= sorted.at(-1)!;
    month = addMonths(month, 1)
  )
    span.push(month);
  return span;
};
