
function Filter({ handleFilter, selectedGroup }) {
  return (
    <select value={selectedGroup} onChange={handleFilter} className="filter-select">
      <option value="All">All categories</option>
      <option value="beauty">Beauty</option>
      <option value="fragrances">Perfumery</option>
      <option value="furniture">Furniture</option>
      <option value="groceries">Groceries</option>
    </select>
  );
}

export default Filter;
