import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { leads } from '../data/mockData.js';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'replied', label: 'Replied' },
  { key: 'warm', label: 'Opened' },
  { key: 'cold', label: 'New' },
];

function StageTag({ stage, label }) {
  const cls =
    stage === 'replied' ? 'tag replied dot' :
    stage === 'warm' ? 'tag warm dot' :
    'tag cold dot';
  return <span className={cls}>{label}</span>;
}

export default function Leads() {
  const nav = useNavigate();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filter !== 'all' && l.stage !== filter) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        l.company.toLowerCase().includes(q) ||
        l.contact.toLowerCase().includes(q) ||
        l.industry.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-kicker">Workspace / Pipeline</div>
          <h1 className="page-title">Leads</h1>
          <div className="page-sub">
            AIエージェントが抽出した営業先リスト ・ 全 {leads.length} 社
          </div>
        </div>
        <div className="page-head-right">
          <button className="btn-ghost btn">Export</button>
          <button className="btn">+ New list</button>
        </div>
      </div>

      <div className="filters">
        <div className="search">
          <span>⌕</span>
          <input
            placeholder="会社名・担当者・業界で検索"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`chip ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <table className="table">
        <thead>
          <tr>
            <th style={{ width: '32%' }}>Company</th>
            <th>Contact</th>
            <th>Stage</th>
            <th className="t-num">Score</th>
            <th className="t-num">Touches</th>
            <th className="t-num">Last contact</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((l) => (
            <tr key={l.id} onClick={() => nav(`/leads/${l.id}`)}>
              <td>
                <div className="t-name">{l.company}</div>
                <div className="t-sub">{l.industry} ・ {l.size}</div>
              </td>
              <td>
                <div>{l.contact}</div>
                <div className="t-sub">{l.role}</div>
              </td>
              <td>
                <StageTag stage={l.stage} label={l.stageLabel} />
              </td>
              <td className="t-num">{l.score}</td>
              <td className="t-num">{l.touches}</td>
              <td className="t-num">{l.lastContact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
