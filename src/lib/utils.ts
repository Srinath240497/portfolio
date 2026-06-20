export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatExperienceDate(date: string): string {
  if (date === "present") return "Present";

  const [year, month] = date.split("-");
  const parsed = new Date(Number(year), Number(month) - 1);

  return parsed.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
}

export function formatExperienceRange(
  startDate: string,
  endDate: string,
): string {
  return `${formatExperienceDate(startDate)} – ${formatExperienceDate(endDate)}`;
}
