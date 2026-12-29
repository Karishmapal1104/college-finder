import { useState, useEffect } from "react";

export default function App() {
  const [state, setState] = useState("");
  const [colleges, setColleges] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [compare, setCompare] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "" });

  const shown = colleges.filter(c =>
    `${c.name} ${c.city}`.toLowerCase().includes(search.toLowerCase()));

  function toggleCompare(college) {
    if (compare.some(c => c.id === college.id))
      setCompare(compare.filter(c => c.id !== college.id));
    else if (compare.length < 2) setCompare([...compare, college]);
  }

  async function enquire(collegeId) {
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, collegeId }),
    });
    const data = await res.json();
    setError(data.error || data.message);
  }

    useEffect(() => {
    setSelected(null);
    fetch(`/api/colleges?state=${encodeURIComponent(state)}`)
      .then(res => res.json())
      .then(setColleges)
      .catch(() => setError("Could not load colleges. Check the server."));
  }, [state]);

  async function showDetails(id) {
    const res = await fetch(`/api/colleges/${id}`);
    const data = await res.json();
    if (res.ok) setSelected(data);
    else setError(data.error);
  }

  return (
    <main>
      <h1>Engineering College</h1>
      <label>Search by college or city
        <input value={search} onChange={e => setSearch(e.target.value)} />
      </label>
      <label>Your name
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      </label>
      <label>Phone number
        <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
      </label>
      <label>State
        <select value={state} onChange={e => setState(e.target.value)}>
          <option value="">All states</option>
          <option>Maharashtra</option>
          <option>Madhya Pradesh</option>
        </select>
      </label>
      <p role="status">{error}</p>
      <ul>
        {shown.map(c => (
          <li key={c.id}>
            <div>
              <h2>{c.name}</h2>
              <p>{c.city}, {c.state}</p>
              {selected?.id === c.id && (
                <p>Type: {selected.type}<br />Established: {selected.since}<br />
                Check the official website for fees and admission.</p>
              )}
            </div>
            <div>
              <button onClick={() => showDetails(c.id)}>View details</button>{" "}
              <button onClick={() => toggleCompare(c)}>
                {compare.some(x => x.id === c.id) ? "Remove" : "Compare"}
              </button>{" "}
              <button onClick={() => enquire(c.id)}>Enquire</button>
            </div>
          </li>
        ))}
      </ul>
      {compare.length === 2 && (
        <table>
          <tbody>
            {["name", "city", "state", "type", "since"].map(key => (
              <tr key={key}><th>{key}</th>{compare.map(c => <td key={c.id}>{c[key]}</td>)}</tr>
            ))}
          </tbody>
        </table>
      )}
      <footer>Built with React, Node.js and Express by Karishma Pal</footer>
    </main>
  );
}
