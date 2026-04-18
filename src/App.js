import React, { useEffect, useState, useRef } from "react";
import { fetchCharacters } from "./helper/fetch";
import Character from "./components/Character";
import './App.css'


function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [debouncedName, setDebouncedName] = useState("");
  const debounceTimer = useRef(null);

  const loadCharacters = async () => {
    try {
      const data = await fetchCharacters({ page, name, status });
      setCharacters(data.results);
      setPages(data.info.pages);
    } catch (error) {
      setCharacters([]);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setName(value);
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      setDebouncedName(value);
      setPage(1);
    }, 500);
  };

  useEffect(() => {
    loadCharacters();
  }, [page, debouncedName, status]);

  const handleFilter = (e) => {
    setPage(1);
    setStatus(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Rick & Morty Characters</h2>

      <div
        className="header"
      >
        <input
          type="text"
          placeholder="Search by name"
          value={name}
          onChange={handleSearch}
        />

        <select
          style={{ height: "stretch" }}
          value={status}
          onChange={handleFilter}
        >
          <option value="">All</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
        </select>
      </div>

      <div className="card">
        {characters.map((char) => (
          <Character key={char.id} character={char} />
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {pages}
        </span>

        <button disabled={page === pages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
