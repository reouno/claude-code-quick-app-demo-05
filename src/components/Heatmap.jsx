// Simple activity heatmap: 7 rows (days) × 24 columns (hours).
// Values are deterministic so the mock looks consistent.

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

function pseudo(d, h) {
  // Weight business hours higher, weekends lower.
  const base = Math.sin((d + 1) * 1.3 + h * 0.7) * 0.5 + 0.5;
  const workHours = h >= 9 && h <= 18 ? 1 : 0.25;
  const weekend = d >= 5 ? 0.35 : 1;
  return Math.min(1, base * workHours * weekend + 0.05);
}

function cellColor(v) {
  if (v < 0.12) return '#ececea';
  if (v < 0.28) return '#efdcd5';
  if (v < 0.5) return '#e6b5a5';
  if (v < 0.72) return '#d88871';
  return '#d06a57';
}

export default function Heatmap() {
  return (
    <div>
      <div className="heatmap">
        {DAYS.map((day, d) => (
          <Row key={day} day={day} dIdx={d} />
        ))}
      </div>
      <div className="heatmap" style={{ marginTop: 6 }}>
        <span />
        <div className="hm-axis">
          <span>00</span>
          <span>06</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </div>
      </div>
    </div>
  );
}

function Row({ day, dIdx }) {
  const cells = [];
  for (let h = 0; h < 24; h++) {
    cells.push(
      <div
        key={h}
        className="hm-cell"
        style={{ background: cellColor(pseudo(dIdx, h)) }}
      />
    );
  }
  return (
    <>
      <span className="hm-row-label">{day}</span>
      {cells}
    </>
  );
}
