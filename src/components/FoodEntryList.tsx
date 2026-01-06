import React from 'react';
import type { FoodEntry, FoodItem } from '../types';
import { attachFood, calculateEntryTotals } from '../utils/calc';

interface Props {
  entries: FoodEntry[];
  foods: FoodItem[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const FoodEntryList: React.FC<Props> = ({ entries, foods, onEdit, onDelete }) => {
  const withFood = attachFood(entries, foods);

  if (!withFood.length) {
    return (
      <div className="card">
        <h2>Today&apos;s Entries</h2>
        <p>No entries yet. Add your first meal on the left.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Today&apos;s Entries</h2>
      <div className="table-wrapper">
        <table className="entry-table">
          <thead>
            <tr>
              <th>Food</th>
              <th>Qty</th>
              <th>Unit</th>
              <th>Calories</th>
              <th>Protein (g)</th>
              <th>Carbs (g)</th>
              <th>Fat (g)</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {withFood.map((entry) => {
              const totals = calculateEntryTotals(entry);
              return (
                <tr key={entry.id}>
                  <td>{entry.food.name}</td>
                  <td>
                    {entry.quantity}
                  </td>
                  <td>{entry.food.unit}</td>
                  <td>{totals.calories.toFixed(0)}</td>
                  <td>{totals.protein.toFixed(1)}</td>
                  <td>{totals.carbs.toFixed(1)}</td>
                  <td>{totals.fat.toFixed(1)}</td>
                  <td className="row-actions">
                    <button type="button" className="link" onClick={() => onEdit(entry.id)}>
                      Edit
                    </button>
                    <button type="button" className="link danger" onClick={() => onDelete(entry.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};


