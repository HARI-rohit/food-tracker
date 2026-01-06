import React from 'react';

interface HeaderProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  onExportPdf: () => void;
  onAddFood: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedDate,
  onDateChange,
  onExportPdf,
  onAddFood,
}) => {
  return (
    <header className="header">
      <div className="title-block">
        <h1>Daily Food &amp; Macro Tracker</h1>
        <p className="subtitle">Track calories, protein, carbs and fat for your Indian meals.</p>
      </div>
      <div className="header-controls">
        <label className="field">
          <span>Date</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
          />
        </label>
        <button type="button" onClick={onAddFood}>
          Add New Item
        </button>
        <button type="button" onClick={onExportPdf} className="secondary">
          Export PDF
        </button>
      </div>
    </header>
  );
};



