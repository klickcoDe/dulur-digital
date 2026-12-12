// Metrik ringan tanpa dependensi — format Prometheus text.
const counters = new Map<string, number>();

export function inc(name: string, value = 1) {
  counters.set(name, (counters.get(name) ?? 0) + value);
}

export function renderMetrics(): string {
  const lines: string[] = [];
  for (const [name, value] of counters) {
    lines.push(`# TYPE ${name} counter`);
    lines.push(`${name} ${value}`);
  }
  return lines.join("\n") + "\n";
}