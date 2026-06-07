import React, { useState, useEffect } from "react";
import { Note, Category, ViewType } from "./types/note";
import CategoryGrid from "./components/CategoryGrid";
import ExportView from "./components/ExportView";
import CalendarView from "./components/CalendarView";
import CategoryDetail from "./components/CategoryDetail";
import DataManagement from "./components/DataManagement";
import StaticPages from "./components/StaticPages";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const categories: Category[] = [
    {
      id: "addiction",
      name: "Addiction",
      class: "category-addiction",
      icon: "AlertTriangle",
    },
    {
      id: "appearance",
      name: "Appearance",
      class: "category-appearance",
      icon: "Mirror",
    },
    {
      id: "budget",
      name: "Budget",
      class: "category-budget",
      icon: "Calculator",
    },
    {
      id: "business",
      name: "Business",
      class: "category-business",
      icon: "Briefcase",
    },
    {
      id: "challenges",
      name: "Challenges",
      class: "category-challenges",
      icon: "Mountain",
    },
    {
      id: "debt-reduction",
      name: "Debt Reduction",
      class: "category-debt-reduction",
      icon: "TrendingDown",
    },
    { id: "diet", name: "Diet", class: "category-diet", icon: "Apple" },
    {
      id: "education",
      name: "Education",
      class: "category-education",
      icon: "GraduationCap",
    },
    {
      id: "exercise",
      name: "Exercise",
      class: "category-exercise",
      icon: "Dumbbell",
    },
    { id: "faith", name: "Faith", class: "category-faith", icon: "Church" },
    {
      id: "family-life",
      name: "Family Life",
      class: "category-family-life",
      icon: "Users",
    },
    { id: "goals", name: "Goals", class: "category-goals", icon: "Target" },
    {
      id: "good-advice",
      name: "Good Advice",
      class: "category-good-advice",
      icon: "Lightbulb",
    },
    {
      id: "habits",
      name: "Habits",
      class: "category-habits",
      icon: "RotateCcw",
    },
    { id: "health", name: "Health", class: "category-health", icon: "Heart" },
    {
      id: "hobbies",
      name: "Hobbies",
      class: "category-hobbies",
      icon: "Palette",
    },
    { id: "home", name: "Home", class: "category-home", icon: "Home" },
    {
      id: "mental-health",
      name: "Mental Health",
      class: "category-mental-health",
      icon: "Brain",
    },
    { id: "money", name: "Money", class: "category-money", icon: "DollarSign" },
    {
      id: "my-character",
      name: "My Character",
      class: "category-my-character",
      icon: "User",
    },
    {
      id: "nature",
      name: "Nature",
      class: "category-nature",
      icon: "TreePine",
    },
    {
      id: "reading",
      name: "Reading",
      class: "category-reading",
      icon: "BookOpen",
    },
    {
      id: "relationships",
      name: "Relationships",
      class: "category-relationships",
      icon: "HeartHandshake",
    },
    {
      id: "romance",
      name: "Romance",
      class: "category-romance",
      icon: "Heart",
    },
    {
      id: "setbacks",
      name: "Setbacks",
      class: "category-setbacks",
      icon: "TrendingDown",
    },
    {
      id: "social-life",
      name: "Social Life",
      class: "category-social-life",
      icon: "UserCheck",
    },
    {
      id: "strategies",
      name: "Strategies",
      class: "category-strategies",
      icon: "Map",
    },
    {
      id: "transportation",
      name: "Transportation",
      class: "category-transportation",
      icon: "Car",
    },
    { id: "travel", name: "Travel", class: "category-travel", icon: "Plane" },
    {
      id: "volunteering",
      name: "Volunteering",
      class: "category-volunteering",
      icon: "HandHeart",
    },
    { id: "wins", name: "Wins", class: "category-wins", icon: "Trophy" },
    { id: "work", name: "Work", class: "category-work", icon: "Laptop" },
    {
      id: "writing",
      name: "Writing",
      class: "category-writing",
      icon: "PenTool",
    },
  ];

  // Load notes from localStorage on component mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tracker-notes");
      if (stored) {
        setNotes(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading notes:", error);
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    try {
      localStorage.setItem("tracker-notes", JSON.stringify(notes));
    } catch (error) {
      console.error("Error saving notes:", error);
    }
  }, [notes]);

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setCurrentView("category-detail");
  };

  const handleAddNote = (noteData: Omit<Note, "id" | "createdAt">) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [...prev, newNote]);
  };

  const handleEditNote = (noteId: string, updatedNote: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === noteId ? { ...note, ...updatedNote } : note,
      ),
    );
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
  };

  const handleImportNotes = (importedNotes: Note[]) => {
    setNotes(importedNotes);
  };

  const handleAddNoteForDate = (date: string) => {
    // For calendar view, we'll show a simple prompt for now
    // In a full implementation, you might want to show a category selector
    const categoryId = prompt(
      "Enter category ID (e.g., 'exercise', 'diet', 'work'):",
    );
    if (categoryId) {
      const category = categories.find((c) => c.id === categoryId);
      if (category) {
        setSelectedCategory(category);
        setCurrentView("category-detail");
      } else {
        alert("Category not found. Please use a valid category ID.");
      }
    }
  };

  const renderView = () => {
    switch (currentView) {
      case "home":
        return (
          <div className="view active">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search categories..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <CategoryGrid
              categories={categories}
              searchTerm={searchTerm}
              onCategoryClick={handleCategoryClick}
            />
          </div>
        );
      case "calendar":
        return (
          <div className="view active">
            <CalendarView
              notes={notes}
              categories={categories}
              onAddNote={handleAddNoteForDate}
            />
          </div>
        );
      case "export":
        return (
          <div className="view active">
            <ExportView notes={notes} categories={categories} />
          </div>
        );
      case "category-detail":
        return selectedCategory ? (
          <div className="view active">
            <CategoryDetail
              category={selectedCategory}
              notes={notes}
              onAddNote={handleAddNote}
              onEditNote={handleEditNote}
              onDeleteNote={handleDeleteNote}
              onBack={() => setCurrentView("home")}
            />
          </div>
        ) : (
          <div className="view active">
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Category not found</h2>
              <button
                onClick={() => setCurrentView("home")}
                className="nav-btn"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      case "data-management":
        return (
          <div className="view active">
            <DataManagement
              notes={notes}
              categories={categories}
              onImportNotes={handleImportNotes}
            />
          </div>
        );
      case "about":
        return (
          <div className="view active">
            <StaticPages type="about" />
          </div>
        );
      case "terms":
        return (
          <div className="view active">
            <StaticPages type="terms" />
          </div>
        );
      case "privacy":
        return (
          <div className="view active">
            <StaticPages type="privacy" />
          </div>
        );
      default:
        return (
          <div className="view active">
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
              <button
                onClick={() => setCurrentView("home")}
                className="nav-btn"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="nav-bar">
        <h1>The Tracker</h1>
        <div className="nav-buttons">
          <button
            className={`nav-btn ${currentView === "home" ? "active" : ""}`}
            onClick={() => setCurrentView("home")}
          >
            Home
          </button>
          <button
            className={`nav-btn ${currentView === "calendar" ? "active" : ""}`}
            onClick={() => setCurrentView("calendar")}
          >
            Calendar
          </button>
          <button
            className={`nav-btn ${currentView === "export" ? "active" : ""}`}
            onClick={() => setCurrentView("export")}
          >
            Export
          </button>
          <button
            className={`nav-btn ${currentView === "data-management" ? "active" : ""}`}
            onClick={() => setCurrentView("data-management")}
          >
            Data Management
          </button>
        </div>
      </nav>

      {/* Beta Banner */}
      <div className="beta-banner">
        This site is in beta now and will be available to the public in a few
        months.
      </div>

      {/* Main Content */}
      {renderView()}

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-8 mt-16">
        <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-4">
          <p>&copy; 2024 The Tracker. All rights reserved.</p>
          <div className="flex gap-8">
            <button
              onClick={() => setCurrentView("terms")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => setCurrentView("privacy")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setCurrentView("about")}
              className="text-white hover:text-gray-300 transition-colors"
            >
              About
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
