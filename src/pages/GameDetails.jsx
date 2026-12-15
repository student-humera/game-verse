import { useParams, Link } from "react-router-dom"
import games from "../data/games"

function GameDetails() {
    const { id } = useParams();
    const game = games.find((game) => game.id === Number(id));

    if(!game) {
        return (
            <div className="p-6">
                <h2>Game not found</h2>
                <Link to="/">Back to Home</Link>
            </div>
        )
    }
    return (
        <div className="bg-gray-50 min-h-screen p-6">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
                <Link to="/" className="text-orange-700">
                ← Back
                </Link>
                
                <img src={game.image} alt={game.name} className="w-full h-64 object-cover rounded-lg my-4"/>
                <h1 className="text-3xl font-bold">{game.name}</h1>
                <p className="text-gray-500 my-2">{game.genre}</p>
                <p className="text-gray-700 my-4">{game.description}</p>

                <a href={game.website} target="_blank" rel="noopener noreferrer" className="inline-block bg-orange-600 text-white px-5 py-2 rounded-md">
                    Official website
                </a>
            </div>
        </div>
        
    )
}
export default GameDetails