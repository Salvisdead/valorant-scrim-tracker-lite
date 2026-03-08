function MatchFilters({ filters, onFilterChange, onClearFilters }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onFilterChange(name, value);
  }

  return (
    <div
      style={{
        border: "1px solid #333",
        borderRadius: "12px",
        padding: "1.2rem",
        background: "#202020",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "1rem",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.35rem" }}>Filters</h2>

        <button type="button" onClick={onClearFilters}>
          Clear Filters
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "0.85rem",
        }}
      >
        <input
          type="text"
          name="map"
          placeholder="Map"
          value={filters.map}
          onChange={handleChange}
        />

        <input
          type="text"
          name="opponent"
          placeholder="Opponent"
          value={filters.opponent}
          onChange={handleChange}
        />

        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleChange}
        />

        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

export default MatchFilters;