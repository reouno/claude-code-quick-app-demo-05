import { useParams, Link } from 'react-router-dom';
import { leads, mails, defaultMails } from '../data/mockData.js';

function ScoreRing({ value }) {
  const size = 120;
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="score-ring">
      <svg width={size} height={size}>
        <circle className="track" cx={size / 2} cy={size / 2} r={r} />
        <circle
          className="value"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-value">
        <strong>{value}</strong>
        <span>Lead score</span>
      </div>
    </div>
  );
}

export default function LeadDetail() {
  const { id } = useParams();
  const lead = leads.find((l) => l.id === id) || leads[0];
  const threadRaw = mails[lead.id] || defaultMails;
  // Newest first for display.
  const thread = [...threadRaw].reverse();

  return (
    <>
      <Link to="/leads" className="back-link">← Back to leads</Link>

      <div className="detail-hero">
        <div>
          <div className="page-kicker">Leads / {lead.industry}</div>
          <h1 className="page-title">{lead.company}</h1>
          <div className="page-sub">{lead.summary}</div>
          <div className="detail-meta">
            <div>
              <span className="detail-meta-label">Contact</span>
              <span className="detail-meta-value">{lead.contact}</span>
              <span className="page-sub">{lead.role}</span>
            </div>
            <div>
              <span className="detail-meta-label">Email</span>
              <span className="detail-meta-value">{lead.email}</span>
            </div>
            <div>
              <span className="detail-meta-label">Location</span>
              <span className="detail-meta-value">{lead.location}</span>
            </div>
            <div>
              <span className="detail-meta-label">Website</span>
              <span className="detail-meta-value">{lead.website}</span>
            </div>
          </div>
        </div>
        <div className="detail-score">
          <ScoreRing value={lead.score} />
          <button className="btn">Draft next email</button>
        </div>
      </div>

      <section className="section">
        <div className="cols-2">
          <div>
            <div className="section-head">
              <div className="section-title">Approach Timeline</div>
              <div className="section-meta">{threadRaw.length} touches</div>
            </div>
            <div className="timeline">
              {thread.map((m, i) => (
                <div
                  key={m.id}
                  className={`tl-item ${m.dir === 'in' || i === 0 ? 'highlight' : ''}`}
                >
                  <div className="tl-head">
                    <span className="tl-title">
                      {m.dir === 'in' ? '返信を受信' : 'エージェントが送信'}
                    </span>
                    <span className="tl-time">{m.date}</span>
                  </div>
                  <div className={`mail-card ${m.dir === 'in' ? 'replied' : ''}`}>
                    <div className="mail-head">
                      <span>
                        {m.dir === 'in'
                          ? `from ${lead.contact}`
                          : `to ${lead.email}`}
                      </span>
                      <span>{m.status}</span>
                    </div>
                    <div className="mail-subject">{m.subject}</div>
                    <div className="mail-body">{m.body}</div>
                    {m.dir === 'out' && (
                      <div className="mail-foot">
                        <span>Opens <b>{m.opens}</b></span>
                        <span>Clicks <b>{m.clicks}</b></span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-head">
              <div className="section-title">Company Facts</div>
              <div className="section-meta">AI enriched</div>
            </div>
            <div className="panel" style={{ marginBottom: 20 }}>
              <h4>Profile</h4>
              <dl className="kv">
                <dt>業種</dt><dd>{lead.industry}</dd>
                <dt>規模</dt><dd>{lead.size}</dd>
                <dt>売上高</dt><dd>{lead.revenue}</dd>
                <dt>拠点</dt><dd>{lead.location}</dd>
                <dt>タグ</dt><dd>{lead.tags.join(' / ')}</dd>
              </dl>
            </div>

            <div className="panel" style={{ marginBottom: 20 }}>
              <h4>Engagement</h4>
              <dl className="kv">
                <dt>ステータス</dt><dd>{lead.stageLabel}</dd>
                <dt>スコア</dt><dd>{lead.score}</dd>
                <dt>接触回数</dt><dd>{lead.touches}</dd>
                <dt>最終コンタクト</dt><dd>{lead.lastContact}</dd>
              </dl>
            </div>

            <div className="panel">
              <h4>Next Action</h4>
              <div style={{ fontSize: 12, lineHeight: 1.7 }}>
                {lead.stage === 'replied'
                  ? 'エージェントが商談調整メールを下書き中。確認後、ワンクリックで返信可能です。'
                  : lead.stage === 'warm'
                  ? '開封シグナルを検知。4/16 (木) 朝に自動フォローアップ予定。'
                  : '次回配信枠に組み込み済。初回コールドメール送信待ち。'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
