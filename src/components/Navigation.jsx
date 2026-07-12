export default function Navigation({ page, setPage }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "25px",
      }}
    >
      <button
        onClick={() => setPage("pokedex")}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "bold",
          backgroundColor:
            page === "pokedex" ? "#d32f2f" : "#d9d9d9",
          color:
            page === "pokedex" ? "white" : "black",
        }}
      >
        Pokédex
      </button>

      <button
        onClick={() => setPage("editor")}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "bold",
          backgroundColor:
            page === "editor" ? "#1976d2" : "#d9d9d9",
          color:
            page === "editor" ? "white" : "black",
        }}
      >
        Sticker Editor
      </button>
    </div>
  );
}