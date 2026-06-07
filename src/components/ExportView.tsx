import React, { useState } from "react";
import { Note, Category } from "../types/note";
import { generatePDF } from "../utils/pdfGenerator";

interface ExportViewProps {
  notes: Note[];
  categories: Category[];
}

const ExportView: React.FC<ExportViewProps> = ({ notes, categories }) => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categories.map((c) => c.id),
  );

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleSelectAll = () => {
    setSelectedCategories(categories.map((c) => c.id));
  };

  const handleSelectNone = () => {
    setSelectedCategories([]);
  };

  const exportNotes = (format: "txt" | "html" | "pdf") => {
    let filteredNotes = [...notes];

    // Filter by date range
    if (fromDate || toDate) {
      filteredNotes = filteredNotes.filter((note) => {
        const noteDate = new Date(note.date);
        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        if (from && to) {
          return noteDate >= from && noteDate <= to;
        } else if (from) {
          return noteDate >= from;
        } else if (to) {
          return noteDate <= to;
        }
        return true;
      });
    }

    // Filter by selected categories
    filteredNotes = filteredNotes.filter((note) =>
      selectedCategories.includes(note.category),
    );

    if (filteredNotes.length === 0) {
      alert("No notes to export.");
      return;
    }

    if (format === "pdf") {
      generatePDF(
        filteredNotes,
        categories,
        fromDate,
        toDate,
        selectedCategories,
      );
      return;
    }

    filteredNotes.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );

    let content = "";
    let filename = `tracker_notes_${Date.now()}`;

    if (format === "txt") {
      content = "The Tracker - Personal Progress Notes\n\n";
      filteredNotes.forEach((note) => {
        const categoryName =
          categories.find((c) => c.id === note.category)?.name || note.category;
        content += `Date: ${formatDate(note.date)}\n`;
        content += `Category: ${categoryName}\n`;
        content += `${note.text}\n\n`;
      });
      filename += ".txt";
    } else if (format === "html") {
      content = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>The Tracker - Personal Progress Notes</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
                h1 { color: #333; text-align: center; }
                .note { border: 1px solid #ddd; padding: 15px; margin-bottom: 20px; border-radius: 5px; }
                .note-header { color: #666; font-size: 0.9rem; margin-bottom: 10px; }
                .category { font-weight: bold; color: #007bff; }
            </style>
        </head>
        <body>
            <h1>The Tracker - Personal Progress Notes</h1>
      `;

      filteredNotes.forEach((note) => {
        const categoryName =
          categories.find((c) => c.id === note.category)?.name || note.category;
        content += `
          <div class="note">
              <div class="note-header">
                  <span class="category">${categoryName}</span> - ${formatDate(note.date)}
              </div>
              <div class="note-content">${note.text.replace(/\n/g, "<br>")}</div>
          </div>
        `;
      });

      content += `
        </body>
        </html>
      `;
      filename += ".html";
    }

    downloadFile(
      content,
      filename,
      format === "txt" ? "text/plain" : "text/html",
    );
  };

  const downloadFile = (
    content: string,
    filename: string,
    mimeType: string,
  ) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="export-container">
      <h2>Export Notes</h2>
      <div className="export-options">
        <div className="filter-section">
          <h3>Date Range</h3>
          <div className="date-range">
            <label>
              From:
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="date-input"
              />
            </label>
            <label>
              To:
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="date-input"
              />
            </label>
          </div>
        </div>

        <div className="filter-section">
          <h3>Categories to Include</h3>
          <div className="category-selection-controls">
            <button onClick={handleSelectAll} className="selection-btn">
              Select All
            </button>
            <button onClick={handleSelectNone} className="selection-btn">
              Select None
            </button>
            <span className="selection-count">
              {selectedCategories.length} of {categories.length} selected
            </span>
          </div>
          <div className="category-checkboxes">
            {categories.map((category) => (
              <label key={category.id} className="category-checkbox">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => handleCategoryToggle(category.id)}
                />
                <span className="checkbox-label">{category.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="export-buttons">
          <button onClick={() => exportNotes("txt")} className="export-btn">
            Export as Text (.txt)
          </button>
          <button onClick={() => exportNotes("html")} className="export-btn">
            Export as Web Page (.html)
          </button>
          <button onClick={() => exportNotes("pdf")} className="export-btn pdf">
            Export as PDF (.pdf)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportView;
