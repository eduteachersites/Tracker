// The Tracker - Personal Progress Tracking App
// Pure HTML, CSS, JavaScript implementation

class TrackerApp {
  constructor() {
    this.currentView = "home";
    this.currentCategory = null;
    this.currentDate = new Date();
    this.editingNote = null;
    this.notes = this.loadNotes();
    this.categories = [
      { id: "money", name: "Money", class: "category-money" },
      { id: "exercise", name: "Exercise", class: "category-exercise" },
      { id: "diet", name: "Diet", class: "category-diet" },
      { id: "romance", name: "Romance", class: "category-romance" },
      { id: "nature", name: "Nature", class: "category-nature" },
      { id: "education", name: "Education", class: "category-education" },
      { id: "reading", name: "Reading", class: "category-reading" },
      { id: "writing", name: "Writing", class: "category-writing" },
      { id: "business", name: "Business", class: "category-business" },
      { id: "addiction", name: "Addiction", class: "category-addiction" },
      {
        id: "mental-health",
        name: "Mental Health",
        class: "category-mental-health",
      },
      { id: "health", name: "Health", class: "category-health" },
      { id: "budget", name: "Budget", class: "category-budget" },
      { id: "travel", name: "Travel", class: "category-travel" },
      { id: "work", name: "Work", class: "category-work" },
      {
        id: "relationships",
        name: "Relationships",
        class: "category-relationships",
      },
      { id: "family-life", name: "Family Life", class: "category-family-life" },
      { id: "social-life", name: "Social Life", class: "category-social-life" },
      {
        id: "my-character",
        name: "My Character",
        class: "category-my-character",
      },
      { id: "faith", name: "Faith", class: "category-faith" },
      { id: "habits", name: "Habits", class: "category-habits" },
      {
        id: "debt-reduction",
        name: "Debt Reduction",
        class: "category-debt-reduction",
      },
      {
        id: "transportation",
        name: "Transportation",
        class: "category-transportation",
      },
      { id: "home", name: "Home", class: "category-home" },
      { id: "hobbies", name: "Hobbies", class: "category-hobbies" },
      {
        id: "volunteering",
        name: "Volunteering",
        class: "category-volunteering",
      },
      { id: "appearance", name: "Appearance", class: "category-appearance" },
      { id: "goals", name: "Goals", class: "category-goals" },
      { id: "challenges", name: "Challenges", class: "category-challenges" },
      { id: "wins", name: "Wins", class: "category-wins" },
      { id: "strategies", name: "Strategies", class: "category-strategies" },
      { id: "good-advice", name: "Good Advice", class: "category-good-advice" },
      { id: "setbacks", name: "Setbacks", class: "category-setbacks" },
    ];

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderCategoryGrid();
    this.populateCategorySelect();
    this.showView("home");
    this.checkCookieConsent();
    this.updateStorageInfo();
  }

  setupEventListeners() {
    // Navigation
    document
      .getElementById("home-btn")
      .addEventListener("click", () => this.showView("home"));
    document
      .getElementById("calendar-btn")
      .addEventListener("click", () => this.showView("calendar"));
    document
      .getElementById("export-btn")
      .addEventListener("click", () => this.showView("export"));
    document
      .getElementById("data-management-btn")
      .addEventListener("click", () => this.showView("data-management"));

    // Footer links
    document.getElementById("terms-link").addEventListener("click", (e) => {
      e.preventDefault();
      this.showView("terms");
    });
    document.getElementById("privacy-link").addEventListener("click", (e) => {
      e.preventDefault();
      this.showView("privacy");
    });
    document.getElementById("about-link").addEventListener("click", (e) => {
      e.preventDefault();
      this.showView("about");
    });

    // Back buttons for pages
    document
      .getElementById("back-to-home-about")
      .addEventListener("click", () => this.showView("home"));
    document
      .getElementById("back-to-home-terms")
      .addEventListener("click", () => this.showView("home"));
    document
      .getElementById("back-to-home-privacy")
      .addEventListener("click", () => this.showView("home"));

    // Search
    document
      .getElementById("search-input")
      .addEventListener("input", (e) => {
        this.filterCategories(e.target.value);
        this.enhancedSearch(e.target.value);
      });

    // Category detail
    document
      .getElementById("back-btn")
      .addEventListener("click", () => this.showView("home"));
    document
      .getElementById("add-note-btn")
      .addEventListener("click", () => this.showNoteModal());

    // Date filters
    document
      .getElementById("filter-from")
      .addEventListener("change", () => this.filterNotes());
    document
      .getElementById("filter-to")
      .addEventListener("change", () => this.filterNotes());
    document
      .getElementById("clear-filter")
      .addEventListener("click", () => this.clearDateFilter());

    // Calendar navigation
    document
      .getElementById("prev-month")
      .addEventListener("click", () => this.changeMonth(-1));
    document
      .getElementById("next-month")
      .addEventListener("click", () => this.changeMonth(1));

    // Modal controls
    document
      .getElementById("close-modal")
      .addEventListener("click", () => this.hideNoteModal());
    document
      .getElementById("close-calendar-modal")
      .addEventListener("click", () => this.hideCalendarModal());
    document
      .getElementById("cancel-note")
      .addEventListener("click", () => this.hideNoteModal());
    document
      .getElementById("add-note-from-calendar")
      .addEventListener("click", () => {
        this.hideCalendarModal();
        this.showNoteModal();
      });

    // Data management
    document
      .getElementById("close-data-management")
      .addEventListener("click", () => this.showView("home"));
    document
      .getElementById("export-all-data")
      .addEventListener("click", () => this.exportAllData());
    document
      .getElementById("import-data")
      .addEventListener("click", () => this.importData());

    // Note form
    document
      .getElementById("note-form")
      .addEventListener("submit", (e) => this.saveNote(e));
    document
      .getElementById("note-text")
      .addEventListener("input", () => this.updateWordCount());

    // Export buttons
    document
      .getElementById("export-txt")
      .addEventListener("click", () => this.exportNotes("txt"));
    document
      .getElementById("export-html")
      .addEventListener("click", () => this.exportNotes("html"));
    document
      .getElementById("export-json")
      .addEventListener("click", () => this.exportAllData());

    // Import file
    document
      .getElementById("import-file")
      .addEventListener("change", (e) => this.handleImportFile(e));

    // Cookie consent
    document
      .getElementById("accept-cookies")
      .addEventListener("click", () => this.acceptCookies());
    document
      .getElementById("reject-cookies")
      .addEventListener("click", () => this.rejectCookies());

    // Close modals on outside click
    document.getElementById("note-modal").addEventListener("click", (e) => {
      if (e.target.id === "note-modal") this.hideNoteModal();
    });
    document.getElementById("calendar-modal").addEventListener("click", (e) => {
      if (e.target.id === "calendar-modal") this.hideCalendarModal();
    });
    document.getElementById("cookie-modal").addEventListener("click", (e) => {
      if (e.target.id === "cookie-modal") this.hideCookieModal();
    });
  }

  showView(viewName) {
    // Hide all views
    document
      .querySelectorAll(".view")
      .forEach((view) => view.classList.remove("active"));
    document
      .querySelectorAll(".nav-btn")
      .forEach((btn) => btn.classList.remove("active"));

    // Show selected view
    document.getElementById(`${viewName}-view`).classList.add("active");

    // Update active nav button
    const navButton = document.getElementById(`${viewName}-btn`);
    if (navButton) {
      navButton.classList.add("active");
    }

    this.currentView = viewName;

    // Initialize view-specific content
    if (viewName === "calendar") {
      this.renderCalendar();
    }
  }

  renderCategoryGrid() {
    const grid = document.getElementById("category-grid");
    grid.innerHTML = "";

    this.categories.forEach((category) => {
      const card = document.createElement("div");
      card.className = `category-card ${category.class}`;
      card.innerHTML = `<h3>${category.name}</h3>`;
      card.addEventListener("click", () => this.showCategoryDetail(category));
      grid.appendChild(card);
    });
  }

  filterCategories(searchTerm) {
    const cards = document.querySelectorAll(".category-card");
    const term = searchTerm.toLowerCase();

    cards.forEach((card, index) => {
      const categoryName = this.categories[index].name.toLowerCase();
      if (categoryName.includes(term)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }

  showCategoryDetail(category) {
    this.currentCategory = category;
    document.getElementById("category-title").textContent = category.name;
    this.showView("category-detail");
    this.renderNotes();
  }

  renderNotes() {
    const container = document.getElementById("notes-container");
    const fromDate = document.getElementById("filter-from").value;
    const toDate = document.getElementById("filter-to").value;

    let filteredNotes = this.notes.filter(
      (note) => note.category === this.currentCategory.id,
    );

    // Apply date filter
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

    // Sort by date (newest first)
    filteredNotes.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filteredNotes.length === 0) {
      container.innerHTML =
        '<div class="no-results">No notes found. Add a new note to get started.</div>';
      return;
    }

    container.innerHTML = "";
    filteredNotes.forEach((note) => {
      const noteCard = document.createElement("div");
      noteCard.className = "note-card";
      noteCard.innerHTML = `
                <div class="note-header">
                    <div class="note-date">${this.formatDate(note.date)}</div>
                    <div class="note-actions">
                        <button class="edit-btn" onclick="app.editNote('${note.id}')">✏️</button>
                        <button class="delete-btn" onclick="app.deleteNote('${note.id}')">🗑️</button>
                    </div>
                </div>
                <div class="note-content">${note.text}</div>
            `;
      container.appendChild(noteCard);
    });
  }

  filterNotes() {
    this.renderNotes();
  }

  clearDateFilter() {
    document.getElementById("filter-from").value = "";
    document.getElementById("filter-to").value = "";
    this.renderNotes();
  }

  showNoteModal(note = null) {
    this.editingNote = note;
    const modal = document.getElementById("note-modal");
    const title = document.getElementById("modal-title");
    const form = document.getElementById("note-form");

    if (note) {
      title.textContent = "Edit Note";
      document.getElementById("note-date").value = note.date;
      document.getElementById("note-category").value = note.category;
      document.getElementById("note-text").value = note.text;
    } else {
      title.textContent = "Add New Note";
      form.reset();
      document.getElementById("note-date").value = new Date()
        .toISOString()
        .split("T")[0];
      if (this.currentCategory) {
        document.getElementById("note-category").value =
          this.currentCategory.id;
      }
    }

    this.updateWordCount();
    modal.classList.add("active");
  }

  hideNoteModal() {
    document.getElementById("note-modal").classList.remove("active");
    this.editingNote = null;
  }

  saveNote(e) {
    e.preventDefault();

    const date = document.getElementById("note-date").value;
    const category = document.getElementById("note-category").value;
    const text = document.getElementById("note-text").value.trim();

    // Enhanced validation
    const noteData = { date, category, text };
    const validationErrors = this.validateNoteData(noteData);
    
    if (validationErrors.length > 0) {
      alert("Please fix the following errors:\n" + validationErrors.join("\n"));
      return;
    }

    if (this.editingNote) {
      // Update existing note
      const noteIndex = this.notes.findIndex(
        (n) => n.id === this.editingNote.id,
      );
      if (noteIndex !== -1) {
        this.notes[noteIndex] = {
          ...this.editingNote,
          date,
          category,
          text,
          updatedAt: new Date().toISOString(),
        };
      }
    } else {
      // Create new note
      const note = {
        id: Date.now().toString(),
        date,
        category,
        text,
        createdAt: new Date().toISOString(),
      };
      this.notes.push(note);
    }

    try {
      this.saveNotes();
      this.hideNoteModal();
      this.updateStorageInfo();

      if (this.currentView === "category-detail") {
        this.renderNotes();
      }
      
      // Show success message
      this.showSuccessMessage(this.editingNote ? "Note updated successfully!" : "Note added successfully!");
    } catch (error) {
      this.handleError(error, "saveNote");
    }
  }

  // Success message helper
  showSuccessMessage(message) {
    const successMsg = document.createElement("div");
    successMsg.className = "success-notification";
    successMsg.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 300px;
      ">
        ${message}
        <button onclick="this.parentElement.remove()" style="
          background: none;
          border: none;
          color: white;
          float: right;
          cursor: pointer;
          font-size: 1.2rem;
          margin-left: 10px;
        ">&times;</button>
      </div>
    `;
    
    document.body.appendChild(successMsg);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (successMsg.parentElement) {
        successMsg.remove();
      }
    }, 3000);
  }

  editNote(noteId) {
    const note = this.notes.find((n) => n.id === noteId);
    if (note) {
      this.showNoteModal(note);
    }
  }

  deleteNote(noteId) {
    if (confirm("Are you sure you want to delete this note?")) {
      this.notes = this.notes.filter((n) => n.id !== noteId);
      this.saveNotes();
      this.renderNotes();
    }
  }

  updateWordCount() {
    const text = document.getElementById("note-text").value.trim();
    const wordCount = text
      ? text.split(/\s+/).filter((word) => word !== "").length
      : 0;
    document.getElementById("word-count").textContent = wordCount;
  }

  populateCategorySelect() {
    const select = document.getElementById("note-category");
    this.categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.name;
      select.appendChild(option);
    });
  }

  // Calendar functionality
  renderCalendar() {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    document.getElementById("current-month").textContent =
      `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;

    const daysContainer = document.getElementById("calendar-days");
    daysContainer.innerHTML = "";

    const firstDay = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth(),
      1,
    );
    const lastDay = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      0,
    );
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dayElement = document.createElement("div");
      dayElement.className = "calendar-day";
      dayElement.textContent = date.getDate();

      if (date.getMonth() !== this.currentDate.getMonth()) {
        dayElement.classList.add("other-month");
      }

      if (this.isToday(date)) {
        dayElement.classList.add("today");
      }

      if (this.hasNotesOnDate(date)) {
        dayElement.classList.add("has-notes");
      }

      dayElement.addEventListener("click", () => this.showCalendarModal(date));
      daysContainer.appendChild(dayElement);
    }
  }

  changeMonth(direction) {
    this.currentDate.setMonth(this.currentDate.getMonth() + direction);
    this.renderCalendar();
  }

  isToday(date) {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  hasNotesOnDate(date) {
    const dateStr = date.toISOString().split("T")[0];
    return this.notes.some((note) => note.date === dateStr);
  }

  showCalendarModal(date) {
    const dateStr = date.toISOString().split("T")[0];
    const notesForDate = this.notes.filter((note) => note.date === dateStr);

    document.getElementById("calendar-modal-title").textContent =
      `Notes for ${this.formatDate(dateStr)}`;

    const notesList = document.getElementById("calendar-notes-list");

    if (notesForDate.length === 0) {
      notesList.innerHTML =
        '<p style="text-align: center; color: #6c757d; padding: 2rem;">No notes for this date.</p>';
    } else {
      notesList.innerHTML = "";
      notesForDate.forEach((note) => {
        const categoryName =
          this.categories.find((c) => c.id === note.category)?.name ||
          note.category;
        const noteElement = document.createElement("div");
        noteElement.className = "note-card";
        noteElement.innerHTML = `
                    <div class="note-header">
                        <div class="note-date">${categoryName}</div>
                    </div>
                    <div class="note-content">${note.text}</div>
                `;
        notesList.appendChild(noteElement);
      });
    }

    // Set the date for new note creation
    document.getElementById("note-date").value = dateStr;

    document.getElementById("calendar-modal").classList.add("active");
  }

  hideCalendarModal() {
    document.getElementById("calendar-modal").classList.remove("active");
  }

  // Export functionality
  exportNotes(format) {
    const fromDate = document.getElementById("export-from").value;
    const toDate = document.getElementById("export-to").value;

    let filteredNotes = [...this.notes];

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

    if (filteredNotes.length === 0) {
      alert("No notes to export.");
      return;
    }

    filteredNotes.sort((a, b) => new Date(a.date) - new Date(b.date));

    let content = "";
    let filename = `tracker_notes_${Date.now()}`;

    if (format === "txt") {
      content = "The Tracker - Personal Progress Notes\n\n";
      filteredNotes.forEach((note) => {
        const categoryName =
          this.categories.find((c) => c.id === note.category)?.name ||
          note.category;
        content += `Date: ${this.formatDate(note.date)}\n`;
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
          this.categories.find((c) => c.id === note.category)?.name ||
          note.category;
        content += `
                    <div class="note">
                        <div class="note-header">
                            <span class="category">${categoryName}</span> - ${this.formatDate(note.date)}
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

    this.downloadFile(
      content,
      filename,
      format === "txt" ? "text/plain" : "text/html",
    );
  }

  exportAllData() {
    const data = {
      notes: this.notes,
      exportDate: new Date().toISOString(),
      version: "1.0",
    };

    const content = JSON.stringify(data, null, 2);
    const filename = `tracker_backup_${Date.now()}.json`;

    this.downloadFile(content, filename, "application/json");
  }

  importData() {
    document.getElementById("import-file").click();
  }

  handleImportFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);

        if (data.notes && Array.isArray(data.notes)) {
          if (confirm("This will replace all existing notes. Are you sure?")) {
            this.notes = data.notes;
            this.saveNotes();
            alert("Data imported successfully!");

            if (this.currentView === "category-detail") {
              this.renderNotes();
            }
          }
        } else {
          alert("Invalid file format.");
        }
      } catch (error) {
        alert("Error reading file. Please make sure it's a valid JSON file.");
      }
    };

    reader.readAsText(file);
    e.target.value = ""; // Reset file input
  }

  downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  }

  // Cookie consent functionality
  checkCookieConsent() {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      document.getElementById("cookie-modal").classList.add("active");
    }
  }

  acceptCookies() {
    localStorage.setItem("cookie-consent", "accepted");
    this.hideCookieModal();
  }

  rejectCookies() {
    localStorage.setItem("cookie-consent", "rejected");
    this.hideCookieModal();
  }

  hideCookieModal() {
    document.getElementById("cookie-modal").classList.remove("active");
  }

  // Data persistence
  loadNotes() {
    try {
      const stored = localStorage.getItem("tracker-notes");
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error loading notes:", error);
      return [];
    }
  }

  saveNotes() {
    try {
      localStorage.setItem("tracker-notes", JSON.stringify(this.notes));
    } catch (error) {
      console.error("Error saving notes:", error);
      alert("Error saving notes. Please check your browser storage.");
    }
  }

  // Storage info update
  updateStorageInfo() {
    try {
      const notesData = localStorage.getItem("tracker-notes");
      const dataSize = notesData ? new Blob([notesData]).size : 0;
      const noteCount = this.notes.length;
      
      // Update storage info if elements exist
      const storageInfo = document.querySelector(".storage-info ul");
      if (storageInfo) {
        const existingItems = storageInfo.querySelectorAll("li");
        if (existingItems.length >= 4) {
          // Add dynamic info after existing static items
          const dynamicInfo = document.createElement("li");
          dynamicInfo.innerHTML = `<strong>Total Notes:</strong> ${noteCount}`;
          storageInfo.appendChild(dynamicInfo);
          
          const sizeInfo = document.createElement("li");
          sizeInfo.innerHTML = `<strong>Data Size:</strong> ${(dataSize / 1024).toFixed(2)} KB`;
          storageInfo.appendChild(sizeInfo);
        }
      }
    } catch (error) {
      console.error("Error updating storage info:", error);
    }
  }

  // Enhanced error handling
  handleError(error, context) {
    console.error(`Error in ${context}:`, error);
    
    // Show user-friendly error message
    const errorMsg = document.createElement("div");
    errorMsg.className = "error-notification";
    errorMsg.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 300px;
      ">
        <strong>Error:</strong> ${error.message || 'Something went wrong'}
        <button onclick="this.parentElement.remove()" style="
          background: none;
          border: none;
          color: white;
          float: right;
          cursor: pointer;
          font-size: 1.2rem;
          margin-left: 10px;
        ">&times;</button>
      </div>
    `;
    
    document.body.appendChild(errorMsg);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (errorMsg.parentElement) {
        errorMsg.remove();
      }
    }, 5000);
  }

  // Enhanced data validation
  validateNoteData(note) {
    const errors = [];
    
    if (!note.text || note.text.trim().length === 0) {
      errors.push("Note text is required");
    }
    
    if (!note.category) {
      errors.push("Category is required");
    }
    
    if (!note.date) {
      errors.push("Date is required");
    }
    
    const wordCount = note.text ? note.text.trim().split(/\s+/).filter(word => word !== "").length : 0;
    if (wordCount > 100) {
      errors.push(`Note exceeds 100 word limit (current: ${wordCount} words)");
    }
    
    return errors;
  }

  // Utility functions
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // Enhanced search functionality
  enhancedSearch(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    const cards = document.querySelectorAll(".category-card");
    let visibleCount = 0;
    
    cards.forEach((card, index) => {
      const categoryName = this.categories[index].name.toLowerCase();
      const isVisible = categoryName.includes(term) || term === "";
      
      if (isVisible) {
        card.style.display = "flex";
        card.style.animation = "fadeIn 0.3s ease";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });
    
    // Show "no results" message if needed
    const existingNoResults = document.querySelector(".search-no-results");
    if (existingNoResults) {
      existingNoResults.remove();
    }
    
    if (visibleCount === 0 && term !== "") {
      const noResults = document.createElement("div");
      noResults.className = "search-no-results no-results";
      noResults.textContent = `No categories found for "${searchTerm}"`;
      document.getElementById("category-grid").appendChild(noResults);
    }
  }
}

// Initialize the app when DOM is loaded
let app;
document.addEventListener("DOMContentLoaded", () => {
  app = new TrackerApp();
});
