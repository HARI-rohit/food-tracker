import React from 'react';
import type { DayStats } from '../types';

interface Props {
  stats: DayStats;
}

export const DailySummary: React.FC<Props> = ({ stats }) => {
  const { totalCalories, totalProtein, totalCarbs, totalFat } = stats;
  const calorieFromProtein = totalProtein * 4;
  const calorieFromCarbs = totalCarbs * 4;
  const calorieFromFat = totalFat * 9;
  const totalFromMacros = calorieFromProtein + calorieFromCarbs + calorieFromFat || 1;

  const percent = (value: number) => ((value / totalFromMacros) * 100).toFixed(0);

  return (
    <div className="card summary">
      <h2>Daily Summary</h2>
      <div className="summary-grid">
        <div>
          <span className="label">Calories</span>
          <span className="value">{totalCalories.toFixed(0)}</span>
        </div>
        <div>
          <span className="label">Protein</span>
          <span className="value">
            {totalProtein.toFixed(1)} g ({percent(calorieFromProtein)}%)
          </span>
        </div>
        <div>
          <span className="label">Carbs</span>
          <span className="value">
            {totalCarbs.toFixed(1)} g ({percent(calorieFromCarbs)}%)
          </span>
        </div>
        <div>
          <span className="label">Fat</span>
          <span className="value">
            {totalFat.toFixed(1)} g ({percent(calorieFromFat)}%)
          </span>
        </div>
      </div>
    </div>
  );
};




