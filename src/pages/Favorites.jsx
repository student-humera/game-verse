
import { useState, useEffect, useContext, use } from "react";
import { Link } from "react-router-dom";
import games from "../data/games.js";
import GameCard from "../components/GameCard.jsx";
import { FavoritesContext } from "../context/FavoritesContext.js";

function Favorites() {

  // const [favorites, setFavorites] = useState(() => {
  //   return JSON.parse(localStorage.getItem("favorites")) || [];
  // });

  const { favorites } = useContext(FavoritesContext)

  // useEffect(() => {
  //   localStorage.setItem("favorites", JSON.stringify(favorites));
  // }, [favorites]);

  // function toggleFavorite(id) {
  //   setFavorites(favorites.filter((favId) => favId !== id));
  // }

  const favoriteGames = games.filter((game) =>
    favorites.includes(game.id)
  );

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold mb-5">
          My Favorite Games
        </h1>

        {favoriteGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {favoriteGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                // isFavorite={true}
                // toggleFavorite={toggleFavorite}
              />
            ))}

          </div>
        ) : (
          <div className="text-center mt-10">
            <p className="text-gray-500 mb-4">
              No favorite games yet.
            </p>

            <Link
              to="/"
              className="bg-orange-500 text-white px-4 py-2 rounded-md"
            >
              Browse Games
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default Favorites;
