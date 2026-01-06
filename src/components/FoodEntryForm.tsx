import React, { useEffect, useState } from 'react';
import type { FoodEntry, FoodItem } from '../types';

interface Props {
  foods: FoodItem[];
  date: string;
  editing: FoodEntry | null;
  onSave: (entry: Omit<FoodEntry, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

export const FoodEntryForm: React.FC<Props> = ({ foods, date, editing, onSave, onCancel }) => {
  const [foodId, setFoodId] = useState<string>(editing?.foodId ?? foods[0]?.id ?? '');
  const [quantity, setQuantity] = useState<string>(editing ? String(editing.quantity) : '1');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editing) {
      setFoodId(editing.foodId);
      setQuantity(String(editing.quantity));
    } else {
      setFoodId(foods[0]?.id ?? '');
      setQuantity('1');
    }
  }, [editing, foods]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = Number(quantity);
    if (!foodId) {
      setError('Please select a food.');
      return;
    }
    if (Number.isNaN(q) || q <= 0) {
      setError('Quantity must be greater than 0.');
      return;
    }
    setError(null);
    onSave({
      id: editing?.id,
      foodId,
      quantity: q,
      date,
    });
  };

  const selectedFood = foods.find((f) => f.id === foodId);

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit Entry' : 'Add Food'}</h2>
      <label className="field">
        <span>Food</span>
        <select value={foodId} onChange={(e) => setFoodId(e.target.value)}>
          {foods.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>
          Quantity {selectedFood ? `(${selectedFood.unit === 'g' ? 'grams' : 'pieces'})` : ''}
        </span>
        <input
          type="number"
          min={0}
          step="0.5"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button type="submit">{editing ? 'Save changes' : 'Add entry'}</button>
        {editing && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};


