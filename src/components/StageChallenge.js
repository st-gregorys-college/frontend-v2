import { useEffect, useState } from "react"
import axios from "axios"

import Card from "./Card"
import Dropdown from "./Dropdown"
import { Bar } from 'react-chartjs-2'

import {
  API_URL,
  STAGES,
  STAGE_OPTIONS
} from "../globals"

export default function StageChallenge({ loaded }) {
  const [stage, setStage] = useState(4)
  const [chartData, setChartData] = useState({})
  const [chartAnimation, setChartAnimation] = useState(false)

  const chartOptions = {
    animation: chartAnimation,
    plugins: {
      legend: {
        display: false
      },
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        grid: {
          display: false
        }
      }
    },
    responsive: true,
    maintainAspectRatio: false
  }

  useEffect(async () => {
    setChartAnimation(false)
    
    const { data: { data } } = await axios.get(API_URL + `/data/stage/${stage}`)

    setChartAnimation(true)
    setChartData({
      labels: STAGES[stage],
      datasets: [{
        backgroundColor: 'rgba(123, 180, 223, 0.6)',
        borderColor: 'rgb(130,0,36)',
        pointBackgroundColor: 'rgb(238, 179, 20)',
        borderWidth: '2',
        data: data
      }]
    })

    loaded(true)
  }, [stage])

  return (
    <Card
      header={
        <div className="row align-items-center" style={{height: 35}}>
          <div className="col">
            <h4 className="mb-0">Stage Challenge</h4>
          </div>
          <div className="col-auto">
            <Dropdown
              options={STAGE_OPTIONS}
              onChange={e => setStage(e.target.value)}
            />
          </div>
        </div>
      }
      body={
        <Bar data={chartData} options={chartOptions} />
      }
    />
  );
}