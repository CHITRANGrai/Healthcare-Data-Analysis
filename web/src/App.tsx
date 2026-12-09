import type { ReactNode } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import metrics from './metrics.json'
import './App.css'

const COLORS = ['#2563eb', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6']

function App() {
  const { summary, departments, status, monthly, age, notice } = metrics

  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Healthcare Operations & Patient Analytics</p>
        <h1>Live operations dashboard</h1>
        <p className="lede">
          Visit volume, no-shows, wait times and department load from the portfolio dataset —
          built for a clear, demo-ready health ops story.
        </p>
        <p className="notice">{notice}</p>
      </header>

      <section className="kpis">
        <Kpi label="Visits" value={String(summary.visits)} />
        <Kpi label="No-show rate" value={`${summary.noshow_rate}%`} hint={`${summary.noshow} visits`} />
        <Kpi label="Avg wait" value={`${summary.avg_wait} min`} />
        <Kpi label="Avg length of stay" value={`${summary.avg_los} hrs`} />
        <Kpi
          label="Highest wait dept"
          value={summary.highest_wait_dept}
          hint={`${summary.highest_wait_value} min`}
        />
        <Kpi
          label="Lowest wait dept"
          value={summary.lowest_wait_dept}
          hint={`${summary.lowest_wait_value} min`}
        />
      </section>

      <section className="grid">
        <Card title="Appointment status">
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={status} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>
                  {status.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Average wait by department (minutes)">
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departments} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" fontSize={12} />
                <YAxis type="category" dataKey="department" width={100} fontSize={12} />
                <Tooltip />
                <Bar dataKey="avg_wait" fill="#2563eb" radius={[0, 4, 4, 0]} name="Avg wait" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Monthly visit volume">
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" fontSize={11} />
                <YAxis fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="visits" stroke="#059669" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Visits by age band">
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={age}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="band" fontSize={12} />
                <YAxis fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="visits" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>

      <section className="table-wrap">
        <h2>Department breakdown</h2>
        <table>
          <thead>
            <tr>
              <th>Department</th>
              <th>Visits</th>
              <th>No-shows</th>
              <th>No-show %</th>
              <th>Avg wait</th>
              <th>Avg LOS</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d.department}>
                <td>{d.department}</td>
                <td>{d.visits}</td>
                <td>{d.noshow}</td>
                <td>{d.noshow_rate}%</td>
                <td>{d.avg_wait} min</td>
                <td>{d.avg_los} hrs</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer className="footer">
        <p>
          Source:{' '}
          <a href="https://github.com/CHITRANGrai/Healthcare-Data-Analysis">
            CHITRANGrai/Healthcare-Data-Analysis
          </a>
        </p>
        <p>Author: Chitrang</p>
      </footer>
    </div>
  )
}

function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="kpi">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      {hint ? <p className="kpi-hint">{hint}</p> : null}
    </div>
  )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      {children}
    </article>
  )
}

export default App
