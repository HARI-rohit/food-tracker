import React, { useMemo, useState } from 'react';
import jsPDF from 'jspdf';
import { foodItems as baseFoods } from './data/foodItems';
import type { DayStats, FoodEntry } from './types';
import { attachFood, calculateDayStats } from './utils/calc';
import { loadEntries, saveEntries } from './utils/storage';
import { Header } from './components/Header';
import { FoodEntryForm } from './components/FoodEntryForm';
import { FoodEntryList } from './components/FoodEntryList';
import { DailySummary } from './components/DailySummary';

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export const App: React.FC = () => {
  const [entries, setEntries] = useState<FoodEntry[]>(() => loadEntries());
  const [foods, setFoods] = useState(() => [...baseFoods]);
  const [selectedDate, setSelectedDate] = useState<string>(todayISO());
  const [editingId, setEditingId] = useState<string | null>(null);

  const entriesWithFood = useMemo(() => attachFood(entries, foods), [entries, foods]);
  const dayStats: DayStats = useMemo(
    () => calculateDayStats(entriesWithFood, selectedDate),
    [entriesWithFood, selectedDate],
  );

  const entriesForDay = useMemo(
    () => entries.filter((e) => e.date === selectedDate),
    [entries, selectedDate],
  );

  const editingEntry = entries.find((e) => e.id === editingId) ?? null;

  const updateEntries = (updater: (prev: FoodEntry[]) => FoodEntry[]) => {
    setEntries((prev) => {
      const next = updater(prev);
      saveEntries(next);
      return next;
    });
  };

  const handleSave = (entry: Omit<FoodEntry, 'id'> & { id?: string }) => {
    if (entry.id) {
      updateEntries((prev) => prev.map((e) => (e.id === entry.id ? (entry as FoodEntry) : e)));
    } else {
      const id = crypto.randomUUID();
      const full: FoodEntry = { ...(entry as FoodEntry), id };
      updateEntries((prev) => [...prev, full]);
    }
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this entry?')) return;
    updateEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const handleAddFood = () => {
    const nameInput = window.prompt('Food name');
    const name = nameInput?.trim();
    if (!name) return;
    const unit = window.prompt("Unit? Enter 'g' for grams or 'piece'") as 'g' | 'piece' | null;
    if (unit !== 'g' && unit !== 'piece') return;
    const calories = Number(window.prompt('Calories per unit'));
    const protein = Number(window.prompt('Protein (g) per unit'));
    const carbs = Number(window.prompt('Carbs (g) per unit'));
    const fat = Number(window.prompt('Fat (g) per unit'));
    if ([calories, protein, carbs, fat].some((n) => Number.isNaN(n))) return;
    const id = `custom-${crypto.randomUUID()}`;
    setFoods((prev) => [...prev, { id, name, caloriesPerUnit: calories, proteinPerUnit: protein, carbsPerUnit: carbs, fatPerUnit: fat, unit }]);
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Daily Food Report', 14, 16);
    doc.setFontSize(11);
    doc.text(`Date: ${selectedDate}`, 14, 24);

    let y = 34;
    doc.setFont('helvetica', 'bold');
    doc.text('Food', 14, y);
    doc.text('Qty', 70, y);
    doc.text('Cal', 90, y);
    doc.text('P', 110, y);
    doc.text('C', 130, y);
    doc.text('F', 150, y);
    doc.setFont('helvetica', 'normal');
    y += 6;

    const rows = attachFood(entriesForDay, foods);
    rows.forEach((row) => {
      const t = calculateDayStats([row], row.date);
      doc.text(row.food.name.slice(0, 24), 14, y);
      doc.text(`${row.quantity} ${row.food.unit}`, 70, y);
      doc.text(`${t.totalCalories.toFixed(0)}`, 90, y);
      doc.text(`${t.totalProtein.toFixed(1)}`, 110, y);
      doc.text(`${t.totalCarbs.toFixed(1)}`, 130, y);
      doc.text(`${t.totalFat.toFixed(1)}`, 150, y);
      y += 6;
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.text('Totals:', 14, y);
    doc.text(`${dayStats.totalCalories.toFixed(0)} kcal`, 90, y);
    doc.text(`${dayStats.totalProtein.toFixed(1)} g P`, 130, y);
    doc.text(`${dayStats.totalCarbs.toFixed(1)} g C`, 170, y);
    doc.text(`${dayStats.totalFat.toFixed(1)} g F`, 200, y);

    doc.save(`food-report-${selectedDate}.pdf`);
  };

  return (
    <div className="app-root">
      <Header
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onAddFood={handleAddFood}
        onExportPdf={handleExportPdf}
      />
      <main className="layout">
        <section className="panel left">
          <FoodEntryForm
            key={editingEntry ? editingEntry.id : 'new'}
            foods={foods}
            date={selectedDate}
            onSave={handleSave}
            editing={editingEntry}
            onCancel={() => setEditingId(null)}
          />
        </section>
        <section className="panel right">
          <FoodEntryList
            entries={entriesForDay}
            foods={foods}
            onEdit={setEditingId}
            onDelete={handleDelete}
          />
          <DailySummary stats={dayStats} />
        </section>
      </main>
    </div>
  );
};



