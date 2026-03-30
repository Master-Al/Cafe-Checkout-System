import type { ChangeEvent } from 'react';

import type { SortOption } from '../types';

interface SearchControlsProps {
  searchQuery: string;
  sortBy: SortOption;
  onSearchChange: (query: string) => void;
  onSortChange: (sortBy: SortOption) => void;
}

export const SearchControls = ({
  searchQuery,
  sortBy,
  onSearchChange,
  onSortChange
}: SearchControlsProps) => {
  // Keep this component presentational so Redux stays in the page container.
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onSortChange(event.target.value as SortOption);
  };

  return (
    <div className="search-controls">
      <label className="field">
        <span className="field-label">Search the menu</span>
        <input
          className="field-input"
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Try latte, pastry, or 4.50"
        />
      </label>

      <label className="field field-compact">
        <span className="field-label">Sort by</span>
        <select
          className="field-input"
          value={sortBy}
          onChange={handleSortChange}
        >
          <option value="name">Name</option>
          <option value="price">Price</option>
          <option value="category">Category</option>
        </select>
      </label>
    </div>
  );
};
