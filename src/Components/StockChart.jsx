import { useState, useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

function PriceTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null

  const p = payload[0].payload
  const d = new Date(label + "T00:00:00")

  const money = (n) =>
    typeof n === "number" && !Number.isNaN(n) ? `$${n.toFixed(2)}` : "—"

  return (
    <div
      style={{
        background: "#111",
        color: "#fff",
        padding: "8px 10px",
        borderRadius: 6,
        fontSize: 12,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: 6 }}>
        {d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
      </div>
      <div>Open: {money(p.open)}</div>
      <div>High: {money(p.high)}</div>
      <div>Low: {money(p.low)}</div>
      <div>Close: {money(p.close)}</div>
      <div>Volume: {p.volume?.toLocaleString?.() ?? p.volume ?? "—"}</div>
    </div>
  )
}



function filterByRange(points, range){
  if(!points || points.length === 0) return []

  const latest = points[points.length -1]
  const latestDate = new Date(latest.date + "T00:00:00")

  let startDate

  if (range === "1M"){
    startDate = new Date(latestDate)
    startDate.setMonth(startDate.getMonth() - 1)
  } else if (range === "3M") {
    startDate = new Date(latestDate)
    startDate.setMonth(startDate.getMonth() - 3)
  } else if (range ==="1Y") {
    startDate = new Date(latestDate)
    startDate.setFullYear(startDate.getFullYear() - 1)
  } else if (range == "YTD") {
    startDate = new Date(latestDate.getFullYear(), 0, 1)
  } else {
    return points 
  }

  return points.filter(p => new Date(p.date + "T00:00:00") >= startDate)
}

function StockChart({ points }){
  const [range,setRange] = useState("3M")
  const filtered = useMemo(() => filterByRange(points, range), [points, range])
  return(
    <div>
      <div className="range-toggle">
        {["1M", "3M", "YTD", "1Y"].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={range === r ? "range-btn active" : "range-btn"}
          >
            {r}
          </button>
        ))}
      </div>

      <div style = {{ width: "min(800px, 95vw)", height: 300, margin: "0 auto"}}>
        <ResponsiveContainer width = "100%" height="100%">
          <LineChart data={filtered}>
            <XAxis dataKey="date"  />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip content={<PriceTooltip />}/>
            <Line type="monotone" dataKey="close" dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default StockChart