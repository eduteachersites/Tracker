import jsPDF from "jspdf";
import { Note, Category } from "../types/note";

export const generatePDF = (
  notes: Note[],
  categories: Category[],
  fromDate?: string,
  toDate?: string,
  selectedCategories?: string[],
) => {
  const pdf = new jsPDF();

  // Filter notes by date range and categories if provided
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
  if (selectedCategories && selectedCategories.length > 0) {
    filteredNotes = filteredNotes.filter((note) =>
      selectedCategories.includes(note.category),
    );
  }

  if (filteredNotes.length === 0) {
    alert("No notes to export.");
    return;
  }

  // Sort by date (oldest first)
  filteredNotes.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  // Add title
  pdf.setFontSize(20);
  pdf.text("The Tracker - Personal Progress Notes", 20, 20);

  // Add date range if specified
  if (fromDate || toDate) {
    pdf.setFontSize(12);
    const dateRangeText = `Date Range: ${fromDate || "Beginning"} to ${toDate || "Present"}`;
    pdf.text(dateRangeText, 20, 35);
  }

  let yPosition = fromDate || toDate ? 50 : 35;
  const pageHeight = pdf.internal.pageSize.height;
  const margin = 20;
  const lineHeight = 7;

  filteredNotes.forEach((note, index) => {
    const categoryName =
      categories.find((c) => c.id === note.category)?.name || note.category;

    // Check if we need a new page
    if (yPosition > pageHeight - 60) {
      pdf.addPage();
      yPosition = 20;
    }

    // Add note header with blue category name
    pdf.setFontSize(14);
    pdf.setFont(undefined, "bold");

    // Set blue color for category name (RGB: 0, 123, 255 which is #007bff)
    pdf.setTextColor(0, 123, 255);
    pdf.text(categoryName, margin, yPosition);

    // Reset to black color for the date
    pdf.setTextColor(0, 0, 0);
    pdf.text(
      ` - ${formatDate(note.date)}`,
      margin + pdf.getTextWidth(categoryName),
      yPosition,
    );
    yPosition += lineHeight + 3;

    // Add note content
    pdf.setFontSize(11);
    pdf.setFont(undefined, "normal");

    // Split text into lines that fit the page width
    const textLines = pdf.splitTextToSize(
      note.text,
      pdf.internal.pageSize.width - 2 * margin,
    );

    textLines.forEach((line: string) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(line, margin, yPosition);
      yPosition += lineHeight;
    });

    yPosition += 10; // Add space between notes
  });

  // Generate filename
  const timestamp = new Date().toISOString().split("T")[0];
  const filename = `tracker_notes_${timestamp}.pdf`;

  // Save the PDF
  pdf.save(filename);
};

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
