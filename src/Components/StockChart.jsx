import { useState, useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"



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
            <XAxis dataKey="date" hide />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line type="monotone" dataKey="close" dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default StockChart