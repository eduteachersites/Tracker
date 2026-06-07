import React from "react";
import { Category } from "../types/note";
import * as LucideIcons from "lucide-react";

interface CategoryGridProps {
  categories: Category[];
  searchTerm: string;
  onCategoryClick: (category: Category) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  searchTerm,
  onCategoryClick,
}) => {
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="category-grid">
      {filteredCategories.length === 0 ? (
        <div className="col-span-full text-center py-8 text-gray-500">
          No categories found for "{searchTerm}"
        </div>
      ) : (
        filteredCategories.map((category) => {
          const IconComponent =
            (LucideIcons as any)[category.icon] || LucideIcons.Circle;
          return (
            <div
              key={category.id}
              className={`category-card ${category.class}`}
              onClick={() => onCategoryClick(category)}
            >
              <IconComponent size={32} className="category-icon" />
              <h3>{category.name}</h3>
              <p className="view-notes-text">View Notes</p>
            </div>
          );
        })
      )}
    </div>
  );
};

export default CategoryGrid;
