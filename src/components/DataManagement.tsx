import React, { useRef } from "react";
import { Note, Category } from "../types/note";

interface DataManagementProps {
  notes: Note[];
  categories: Category[];
  onImportNotes: (notes: Note[]) => void;
}

const DataManagement: React.FC<DataManagementProps> = ({
  notes,
  categories,
  onImportNotes,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const data = {
      notes,
      exportDate: new Date().toISOString(),
      version: "1.0",
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `tracker_backup_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        if (data.notes && Array.isArray(data.notes)) {
          const confirmImport = confirm(
            `This will import ${data.notes.length} notes. This action cannot be undone. Continue?`,
          );

          if (confirmImport) {
            onImportNotes(data.notes);
            alert("Data imported successfully!");
          }
        } else {
          alert("Invalid file format. Please select a valid backup file.");
        }
      } catch (error) {
        alert(
          "Error reading file. Please make sure it's a valid JSON backup file.",
        );
      }
    };

    reader.readAsText(file);

    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const clearAllData = () => {
    const confirmClear = confirm(
      "Are you sure you want to delete ALL notes? This action cannot be undone!",
    );

    if (confirmClear) {
      const doubleConfirm = confirm(
        "This will permanently delete all your progress data. Are you absolutely sure?",
      );

      if (doubleConfirm) {
        localStorage.removeItem("tracker-notes");
        onImportNotes([]);
        alert("All data has been cleared.");
      }
    }
  };

  return (
    <div className="data-management">
      <div className="data-management-container">
        <h2>Data Management</h2>

        <div className="data-stats">
          <div className="stat-card">
            <h3>Total Notes</h3>
            <p className="stat-number">{notes.length}</p>
          </div>
          <div className="stat-card">
            <h3>Categories Used</h3>
            <p className="stat-number">
              {new Set(notes.map((note) => note.category)).size} /{" "}
              {categories.length}
            </p>
          </div>
          <div className="stat-card">
            <h3>Date Range</h3>
            <p className="stat-text">
              {notes.length > 0
                ? `${new Date(Math.min(...notes.map((n) => new Date(n.date).getTime()))).toLocaleDateString()} - ${new Date(Math.max(...notes.map((n) => new Date(n.date).getTime()))).toLocaleDateString()}`
                : "No notes yet"}
            </p>
          </div>
        </div>

        <div className="data-actions">
          <div className="action-section">
            <h3>Export Data</h3>
            <p>Download all your notes as a backup file</p>
            <button onClick={exportData} className="export-data-btn">
              Export All Data (JSON)
            </button>
          </div>

          <div className="action-section">
            <h3>Import Data</h3>
            <p>Restore notes from a backup file</p>
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              ref={fileInputRef}
              className="file-input"
              id="import-file"
            />
            <label htmlFor="import-file" className="import-data-btn">
              Choose Backup File
            </label>
          </div>

          <div className="action-section danger">
            <h3>Clear All Data</h3>
            <p>Permanently delete all notes (cannot be undone)</p>
            <button onClick={clearAllData} className="clear-data-btn">
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;
