import { useState, useEffect } from "react";
import { searchGames, getSavedGames, saveGame } from "./api.js";
import './App.css';

function App() {
  // Estado para almacenar el texto de búsqueda
  const [query, setQuery] = useState("");
  // Estado para almacenar los resultados de juegos
  const [results, setResults] = useState([]);
  // Estado para saber cuál juego se está mostrando (índice en el array)
  const [currentIndex, setCurrentIndex] = useState(0);
  // Estado para saber si el ratón está sobre la imagen
  const [hovering, setHovering] = useState(false);
  // Estado para saber si se está buscando (para mostrar "Buscando...")
  const [loading, setLoading] = useState(false);
  // Estado para almacenar mensajes de error
  const [error, setError] = useState("");
  // Estado para almacenar los juegos guardados
  const [savedGames, setSavedGames] = useState([]);

  // Cargar los juegos guardados al iniciar la aplicación
  useEffect(() =>{
    const fetchSaved = async () => {
      const games = await getSavedGames();
      setSavedGames(games);
    };
    fetchSaved();
  }, []);

  // Función que se ejecuta cuando el usuario hace clic en "Buscar"
  const handleSearch = async () => {
    setLoading(true);
    setError("");
    // Llamar a la API para buscar juegos
    const data = await searchGames(query);
    setLoading(false);
    
    // Validar que hay resultados
    if (!data || !data.results || data.results.length === 0) {
      setError("No se encontraron resultados");
      setResults([]);
    } else {
      setResults(data.results);
      setCurrentIndex(0); // Volver al primer juego
    }
  };
  

    // Función para ir al siguiente juego
  const nextGame = () => {
    if (results.length > 0) setCurrentIndex((currentIndex + 1) % results.length);
  };

  // Función para ir al juego anterior
  const prevGame = () => {
    if (results.length > 0) setCurrentIndex((currentIndex - 1 + results.length) % results.length);
  };

  // Obtener el juego actual según el índice
  const currentGame = results[currentIndex];

  return (
    <div className="app-container">
      {/* Título de la aplicación */}
      <h1>🎮 Game Tracker</h1>

      {/* Barra de búsqueda */}
      <div className="search-bar">
        {/* Input para escribir el nombre del juego */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar juegos..."
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        {/* Botón para ejecutar la búsqueda */}
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {/* Mostrar mensaje de error si existe */}
      {error && <div className="error-message">{error}</div>}

      {/* Mostrar la tarjeta del juego si hay resultados */}
      {currentGame ? (
        <div className="game-card">
          {/* Contenedor de la imagen con eventos de ratón */}
          <div 
            className="image-wrapper"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            {/* Si el ratón está sobre la imagen y hay screenshots, mostrar el primero */}
            {hovering && currentGame.screenshots && currentGame.screenshots.length > 0 ? (
              <img 
                src={currentGame.screenshots[0]} 
                alt="Screenshot" 
                className="game-image"
              />
            ) : currentGame.image ? (
              /* Si no, mostrar la imagen principal del juego */
              <img src={currentGame.image} alt={currentGame.name} className="game-image"/>
            ) : (
              /* Si no hay imagen, mostrar un placeholder */
              <div className="placeholder-image">
                <span>{currentGame.name || query}</span>
              </div>
            )}

            {/* Flechas para navegar entre los resultados */}
            <button className="nav-btn left" onClick={prevGame}>◀</button>
            <button className="nav-btn right" onClick={nextGame}>▶</button>
          </div>

          {/* Información del juego */}
          <div className="game-info">
            <h2>{currentGame.name}</h2>
            <p>Año: {currentGame.year || "Desconocido"}</p>
            <p>Género: {currentGame.genre || "Desconocido"}</p>

            {/* Mostrar plataformas si existen */}
            {currentGame.platforms && currentGame.platforms.length > 0 && (
              <p>Plataformas: {currentGame.platforms.join(", ")}</p>
            )}

            {/* Mostrar rating con estrellas */}
            {currentGame.rating && currentGame.rating.mean != null && (
              <p className="rating">
                Rating: {currentGame.rating && currentGame.rating.mean != null 
                ? "★".repeat(Math.round(currentGame.rating.mean * 5)) + ` (${currentGame.rating.count || 0})`
                : "Desconocido"}
              </p>
            )}

            {/* Mostrar descripción corta (máximo 250 caracteres) */}
            {currentGame.short_description && (
              <p className="description">
                {currentGame.short_description
                  ? currentGame.short_description.length > 250
                    ? currentGame.short_description.slice(0, 250) + "..."
                    : currentGame.short_description
                  : "No disponible"}
              </p>
              )}

            {/* Botón para guardar el juego actual */}
            <div className="game-actions">
        <button
          onClick={async () => {
            try {
              const saved = await saveGame(currentGame);
              if (saved) {
                alert(`Juego "${currentGame.name}" guardado ✅`);
              } else {
                alert(`No se pudo guardar el juego ❌`);
              }
            } catch (err) {
              alert(`Error al guardar: ${err.message}`);
            }
          }}
        >
          Guardar juego
        </button>

            </div>

            {/* Galería de screenshots */}
            {currentGame.screenshots && currentGame.screenshots.length > 0 && (
              <div className="screenshots-gallery">
                <p style={{fontSize: "14px", marginTop: "15px", marginBottom: "8px"}}>Capturas:</p>
                <div className="screenshots">
                  {/* Recorrer todas las screenshots y mostrarlas como miniaturas */}
                  {currentGame.screenshots.map((screenshot, idx) => (
                    <img 
                      key={idx} 
                      src={screenshot} 
                      alt={`Screenshot ${idx + 1}`}
                      className="screenshot-thumb"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Si no hay resultados, mostrar este mensaje */
        <p>No hay resultados</p>      )}
      {/* Mostrar la lista de juegos guardados */}
      {savedGames.length > 0 && (
        <div className="saved-games">
          <h3>Juegos guardados:</h3>
          <ul>
            {savedGames.map(game => (
              <li key={game.id}>{game.name} ({game.year || "Desconocido"})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;