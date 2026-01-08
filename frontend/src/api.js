// URL base de la API del backend
const API_URL = "http://localhost:5000/api";

// Función para buscar juegos en la API
export async function searchGames(query) {
    // Validar que el query no esté vacío
    if (!query || query.trim() === "") {
        return { results: [] };
    }

    try {
        // Hacer petición GET a la API del backend
        // encodeURIComponent codifica caracteres especiales de forma segura
        const res = await fetch(`${API_URL}/games/search?query=${encodeURIComponent(query)}`);
        
        // Si la respuesta no es correcta (status 200-299), lanzar un error
        if (!res.ok) {
            throw new Error("Error en la búsqueda");
        }
        
        // Convertir la respuesta a JSON y devolverla
        return await res.json();
    } catch (error) {
        // Si hay error, registrarlo en la consola
        console.error("Error al buscar juegos:", error);
        // Devolver un objeto vacío para no romper la aplicación
        return { results: [] };
    }
}
