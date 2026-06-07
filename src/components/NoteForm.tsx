import React, { useState, useEffect } from "react";
import { Note, Category } from "../types/note";

interface NoteFormProps {
  category: Category;
  note?: Note;
  onSubmit: (note: Omit<Note, "id" | "createdAt">) => void;
  onCancel: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({
  category,
  note,
  onSubmit,
  onCancel,
}) => {
  const [date, setDate] = useState(
    note?.date || new Date().toISOString().split("T")[0],
  );
  const [text, setText] = useState(note?.text || "");
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    const words = text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);
    setWordCount(words.length);
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please enter some text for your note.");
      return;
    }

    if (wordCount > 100) {
      alert("Note must be 100 words or less.");
      return;
    }

    const noteData = {
      date,
      category: category.id,
      text: text.trim(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(noteData);
  };

  return (
    <div className="note-form-container">
      <div className="note-form">
        <div className="note-form-header">
          <h2>{note ? "Edit Note" : "Add New Note"}</h2>
          <div className={`category-badge ${category.class}`}>
            {category.name}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="date-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="text">Note:</label>
            <textarea
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Write your ${category.name.toLowerCase()} note here...`}
              className="note-textarea"
              rows={6}
              required
            />
            <div
              className={`word-count ${wordCount > 100 ? "over-limit" : ""}${wordCount > 90 ? " warning" : ""}`}
            >
              {wordCount}/100 words
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              {note ? "Update Note" : "Add Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;
