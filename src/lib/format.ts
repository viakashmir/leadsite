export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Dates on public pages. A date from an earlier year is printed without the
// year ("24 Nov"), as the owner wants no past year shown. The full date stays in
// the <time> tag and the structured data.
export function publicDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const past = d.getFullYear() < new Date().getFullYear();
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", ...(past ? {} : { year: "numeric" }) });
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
