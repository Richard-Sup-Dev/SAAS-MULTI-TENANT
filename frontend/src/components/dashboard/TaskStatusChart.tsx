"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  TooltipProps,
} from "recharts";

interface TaskStatusChartProps {
  open: number;
  completed: number;
  total: number;
  dark?: boolean; // default true
  height?: number; // altura customizável
}

const COLORS = [
  "#3b82f6",     // azul moderno (Abertas)
  "#10b981",     // verde esmeralda (Concluídas)
  "#f59e0b",     // âmbar/dourado (Em andamento)
];

const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    const { name, value, percent } = payload[0];
    return (
      <div className="
        bg-gray-900/95 backdrop-blur-md border border-gray-700 
        rounded-lg px-4 py-3 shadow-xl text-sm text-white
      ">
        <p className="font-semibold mb-1">{name}</p>
        <p className="text-gray-300">
          {value} tarefas • {((percent || 0) * 100).toFixed(0)}%
        </p>
      </div>
    );
  }
  return null;
};

export const TaskStatusChart: React.FC<TaskStatusChartProps> = ({
  open = 0,
  completed = 0,
  total = 0,
  dark = true,
  height = 220,
}) => {
  const inProgress = Math.max(0, total - open - completed);

  const data = [
    { name: "Abertas", value: open, color: COLORS[0] },
    { name: "Concluídas", value: completed, color: COLORS[1] },
    ...(inProgress > 0 ? [{ name: "Em andamento", value: inProgress, color: COLORS[2] }] : []),
  ];

  // Se não tiver dados, mostra placeholder
  if (total === 0 || data.every(d => d.value === 0)) {
    return (
      <div 
        className="flex items-center justify-center h-full text-gray-500 text-sm italic"
        style={{ height }}
      >
        Nenhuma tarefa registrada ainda
      </div>
    );
  }

  return (
    <div 
      className="w-full"
      style={{ height }}
      aria-label="Gráfico de status das tarefas"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) => 
              percent && percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : null
            }
            labelLine={false}
            animationDuration={1200}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                stroke={dark ? "#1f2937" : "#e5e7eb"}
                strokeWidth={1}
              />
            ))}
          </Pie>

          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ fill: "rgba(255,255,255,0.05)" }}
          />

          <Legend 
            iconType="circle"
            iconSize={12}
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{
              paddingTop: 12,
              fontSize: "0.875rem",
              color: dark ? "#d1d5db" : "#374151",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};