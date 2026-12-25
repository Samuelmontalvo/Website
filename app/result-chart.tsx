import type { Locale } from "./page";

export type ChartRow = {
  label: Record<Locale, string>;
  value: number;
  // With low and high the row shows a point and its spread; otherwise a bar from zero.
  low?: number;
  high?: number;
  text: Record<Locale, string>;
  emphasis?: boolean;
};

// A table with a drawn middle column, so every plotted value is also readable as text.
export function ResultChart({ title, max, rows, locale }: { title: string; max: number; rows: ChartRow[]; locale: Locale }) {
  const at = (value: number) => `${(value / max) * 100}%`;
  return (
    <table className="result-chart">
      <caption>{title}</caption>
      <tbody>
        {rows.map(row => (
          <tr key={row.label.en} className={row.emphasis ? "is-emphasis" : undefined}>
            <th scope="row">{row.label[locale]}</th>
            <td className="result-track" aria-hidden="true">
              <div>
                {row.low !== undefined && row.high !== undefined ? (
                  <>
                    <i className="result-range" style={{ left: at(row.low), width: at(row.high - row.low) }} />
                    <i className="result-point" style={{ left: at(row.value) }} />
                  </>
                ) : (
                  <i className="result-bar" style={{ width: at(row.value) }} />
                )}
              </div>
            </td>
            <td className="result-value">{row.text[locale]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
