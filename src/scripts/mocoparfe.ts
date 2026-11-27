import { Chart } from "chart.js/auto";
import type { TooltipItem } from "chart.js";

interface PercentageItem {
  label: string;
  value: number;
}

fetch("/src/data/mocoparfe.json")
  .then((response) => response.json())
  .then(
    (data: {
      contents: {
        percentage: PercentageItem[];
      };
    }) => {
      const percentage = data.contents.percentage;
      const canvas = document.getElementById(
        "percentageChart",
      ) as HTMLCanvasElement;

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
    },
  );
