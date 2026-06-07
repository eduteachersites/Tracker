import React, { useState } from "react";
import { Note, Category } from "../types/note";
import NoteForm from "./NoteForm";

interface CategoryDetailProps {
  category: Category;
  notes: Note[];
  onAddNote: (note: Omit<Note, "id" | "createdAt">) => void;
  onEditNote: (noteId: string, updatedNote: Partial<Note>) => void;
  onDeleteNote: (noteId: string) => void;
  onBack: () => void;
}

const CategoryDetail: React.FC<CategoryDetailProps> = ({
  category,
  notes,
  onAddNote,
  onEditNote,
  onDeleteNote,
  onBack,
}) => {
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const categoryNotes = notes
    .filter((note) => note.category === category.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleAddNote = (noteData: Omit<Note, "id" | "createdAt">) => {
    onAddNote(noteData);
    setShowNoteForm(false);
  };

  const handleEditNote = (noteData: Omit<Note, "id" | "createdAt">) => {
    if (editingNote) {
      onEditNote(editingNote.id, noteData);
      setEditingNote(null);
    }
  };

  const handleDeleteNote = (noteId: string) => {
    if (confirm("Are you sure you want to delete this note?")) {
      onDeleteNote(noteId);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (showNoteForm) {
    return (
      <NoteForm
        category={category}
        onSubmit={handleAddNote}
        onCancel={() => setShowNoteForm(false)}
      />
    );
  }

  if (editingNote) {
    return (
      <NoteForm
        category={category}
        note={editingNote}
        onSubmit={handleEditNote}
        onCancel={() => setEditingNote(null)}
      />
    );
  }

  return (
    <div className="category-detail">
      <div className="category-detail-header">
        <button onClick={onBack} className="back-btn">
          ← Back to Categories
        </button>
        <div className={`category-title ${category.class}`}>
          <h1>{category.name}</h1>
        </div>
        <button onClick={() => setShowNoteForm(true)} className="add-note-btn">
          + Add Note
        </button>
      </div>

      <div className="notes-list">
        {categoryNotes.length === 0 ? (
          <div className="no-notes">
            <p>No notes yet for {category.name}</p>
            <button
              onClick={() => setShowNoteForm(true)}
              className="add-first-note-btn"
            >
              Add your first note
            </button>
          </div>
        ) : (
          categoryNotes.map((note) => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <span className="note-date">{formatDate(note.date)}</span>
                <div className="note-actions">
                  <button
                    onClick={() => setEditingNote(note)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="note-content">{note.text}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryDetail;
