import React, { useState, useEffect } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "./firebase";
import "./styles.css";

function App() {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState("");
  const [initialScore, setInitialScore] = useState("");
  const [loading, setLoading] = useState(true);

  // Escuchar cambios en tiempo real desde Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "players"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPlayers(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const addPlayer = async () => {
    if (!name || initialScore === "") return;
    await addDoc(collection(db, "players"), {
      name,
      initial: Number(initialScore),
      current: Number(initialScore),
    });
    setName("");
    setInitialScore("");
  };

  const updateScore = async (id, value) => {
    const ref = doc(db, "players", id);
    await updateDoc(ref, {
      current: value === "" ? 0 : Number(value),
    });
  };

  const deletePlayer = async (id) => {
    await deleteDoc(doc(db, "players", id));
  };

  const sortedPlayers = [...players].sort(
    (a, b) => (b.current - b.initial) - (a.current - a.initial)
  );

  return (
    <div className="container">
      <h1>PRODE CG</h1>

      {sortedPlayers.length > 0 && (
        <h2>Ganador actual: {sortedPlayers[0].name} 🏆</h2>
      )}

      <div className="form">
        <input
          type="text"
          placeholder="Nombre del jugador"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
        />
        <input
          type="number"
          placeholder="Puntaje inicial"
          value={initialScore}
          onChange={(e) => setInitialScore(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
        />
        <button onClick={addPlayer}>Agregar</button>
      </div>

      {loading && (
        <p style={{ textAlign: "center", opacity: 0.6 }}>Cargando...</p>
      )}

      {!loading && sortedPlayers.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Jugador</th>
              <th>Inicial</th>
              <th>Actual</th>
              <th>Puntos</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sortedPlayers.map((player, index) => (
              <tr key={player.id}>
                <td>{player.name}</td>
                <td>{player.initial}</td>
                <td>
                  <input
                    type="number"
                    value={player.current}
                    onChange={(e) => updateScore(player.id, e.target.value)}
                  />
                </td>
                <td>
                  <span className="puntaje">
                    {player.current - player.initial > 0 ? "+" : ""}
                    {player.current - player.initial}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-rojo"
                    style={{ padding: "6px 12px", fontSize: "13px" }}
                    onClick={() => deletePlayer(player.id)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && sortedPlayers.length === 0 && (
        <p style={{ textAlign: "center", opacity: 0.5, marginTop: "40px" }}>
          Agregá jugadores para empezar el prode 🏟️
        </p>
      )}
    </div>
  );
}

export default App;