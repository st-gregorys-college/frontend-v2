import { useEffect, useState } from "react";
import axios from "axios";

import Card from "./Card";
import { Bar } from 'react-chartjs-2';

import {
  API_URL
} from "../globals"

export default function YearTotals({ loaded }) {
  const [chartData, setChartData] = useState({})

  useEffect(async () => {
    const { data: { data } } = await axios.get(API_URL + `/data/year_groups`)

    setChartData({
      labels: ['Year 7', 'Year 8', 'Year 9', 'Year 10', 'Year 11', 'Year 12'],
      datasets: [{
        backgroundColor: 'rgba(123, 180, 223, 0.4)',
        borderColor: 'rgb(123, 180, 223)',
        data: [data[7], data[8], data[9], data[10], data[11], data[12]],
        borderWidth: 1
      }]
    })

    loaded(true)
  }, [])

  const chartOptions = {
    plugins: {
      legend: {
        display: false
      }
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
  
  return (
    <Card
      header={
        <h4 className="mb-0">Year Group Totals</h4>
      }
      body={
        <Bar data={chartData} options={chartOptions} />
      }
    />
  );
}