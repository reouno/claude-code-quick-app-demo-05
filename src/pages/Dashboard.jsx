import Sparkline from '../components/Sparkline.jsx';
import Heatmap from '../components/Heatmap.jsx';
import { metrics, funnel, activity, campaigns } from '../data/mockData.js';

export default function Dashboard() {
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-kicker">Workspace / Overview</div>
          <h1 className="page-title">Dashboard</h1>
          <div className="page-sub">
            AIエージェントによる営業活動の最新状況 ・ 自動更新: 毎 5 分
          </div>
        </div>
        <div className="page-head-right">
          <span>Last sync 09:48 JST</span>
          <button className="btn">Run agent</button>
        </div>
      </div>

      <section className="section">
        <div className="metrics">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="metric-label">{m.label}</div>
              <div className="metric-value">{m.value}</div>
              <Sparkline data={m.spark} />
              <div className="metric-foot">
                <span className={`delta ${m.direction === 'down' ? 'down' : ''}`}>
                  {m.delta}
                </span>
                <span>· {m.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cols-2">
          <div>
            <div className="section-head">
              <div className="section-title">Outbound Funnel</div>
              <div className="section-meta">Last 7 days</div>
            </div>
            <div className="funnel">
              {funnel.map((f) => (
                <div className={`funnel-row ${f.highlight ? 'highlight' : ''}`} key={f.label}>
                  <div className="funnel-label">{f.label}</div>
                  <div className="funnel-bar">
                    <div className="funnel-fill" style={{ width: `${f.pct}%` }} />
                  </div>
                  <div className="funnel-value">{f.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-head">
              <div className="section-title">Agent Activity</div>
              <div className="section-meta">Live</div>
            </div>
            <div className="feed">
              {activity.map((a, i) => (
                <div className={`feed-item event-${a.type}`} key={i}>
                  <div className="feed-time">{a.time}</div>
                  <div className="feed-marker"><span /></div>
                  <div className="feed-body">
                    <div className="feed-title">{a.title}</div>
                    <div className="feed-sub">
                      {a.sub}
                      {a.em && <b>{a.em}</b>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cols-2-even">
          <div>
            <div className="section-head">
              <div className="section-title">Send Heatmap</div>
              <div className="section-meta">Weekday × Hour</div>
            </div>
            <Heatmap />
          </div>

          <div>
            <div className="section-head">
              <div className="section-title">Active Campaigns</div>
              <div className="section-meta">{campaigns.length} running</div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th className="t-num">Sent</th>
                  <th className="t-num">Reply</th>
                  <th className="t-num">Meetings</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.name}>
                    <td className="t-name">{c.name}</td>
                    <td className="t-num">{c.sent.toLocaleString()}</td>
                    <td className="t-num">{c.replyRate}</td>
                    <td className="t-num">{c.meetings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
