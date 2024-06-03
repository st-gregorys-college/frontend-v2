import { useEffect, useState } from "react";
import axios from "axios";

import Card from "./Card";
import { Bar } from 'react-chartjs-2';

import { API_URL } from "../globals";

export default function HouseTotals({ loaded }) {
  const [chartData, setChartData] = useState({})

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
  
  useEffect(async () => {
    const { data: { data } } = await axios.get(API_URL + `/data/houses`)
    const house_values = Object.values(data)

    setChartData({
      labels: ['Molloy', 'Laurentian', 'Donovan', 'Kilian'],
      datasets: [{
        backgroundColor: ['rgba(2, 84, 165, 0.4)','rgb(238, 64, 53, 0.4)','rgba(255, 223, 1, 0.4)','rgba(1, 135, 82, 0.4)'],
        borderColor: ['rgb(2, 84, 165)','rgb(238, 64, 53)','rgba(255, 223, 1)','rgba(1, 135, 82)'],
        data: [house_values[0], house_values[1], house_values[2], house_values[3]],
        borderWidth: 1
      }]
    })

    loaded(true)
  }, [])
  
  return (
    <Card
      header={
        <h4 className="mb-0">House Totals</h4>
      }
      body={
        <Bar data={chartData} options={chartOptions} />
      }
    />
  );
}