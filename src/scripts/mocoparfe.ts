import { Chart } from "chart.js/auto";
import type { TooltipItem } from "chart.js";
import data from "../data/mocoparfe.json";

interface PercentageItem {
  label: string;
  value: number;
}

const percentage: PercentageItem[] = data.contents.percentage;
const canvas = document.getElementById("percentageChart") as HTMLCanvasElement;

new Chart(canvas, {
  type: "pie",
  data: {
    labels: percentage.map((item) => item.label),
    datasets: [
      {
        data: percentage.map((item) => item.value),
        backgroundColor: ["#fba7d2", "#ffaabe", "#ffb4a3", "#ffc687"],
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<"pie">) =>
            `${context.label}: ${context.raw}%`,
        },
      },
    },
  },
});
