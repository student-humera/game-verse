import games from '../data/games.js'
import GameCard from '../components/GameCard.jsx'
import { useState, useEffect } from 'react'
//import Favorites from './Favorites.jsx';

function Home() {
    const [search, setSearch] = useState("")

    const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
);

//fav games
// const [favorites, setFavorites] = useState(() => {
//   return JSON.parse(localStorage.getItem("favorites")) || [];
// });

// function toggleFavorite(id) {
//   if (favorites.includes(id)) {
//     setFavorites(favorites.filter((favId) => favId !== id));
//   } else {
//     setFavorites([...favorites, id]);
//   }
// }

// useEffect(() => {
//   localStorage.setItem("favorites", JSON.stringify(favorites));
// }, [favorites]);

  return (
    <div className='bg-gray-50 min-h-screen px-6 py-6 '>
        <div className='max-w-6xl mx-auto'>

            <h1 className='text-2xl font-bold mb-5'>All games</h1>
            
            <div>
                <input type='text' 
                placeholder='Search game!....'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-md px-4 py-2 mb-5"></input>
            </div>
            {/* <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'> */}

                {/* to check whether the game exist */}
        {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGames.map((game) => (
            <GameCard
             key={game.id}
             game={game}
            //  isFavorite={favorites.includes(game.id)}
            //  toggleFavorite={toggleFavorite}
           />
    ))}
    </div>
    ) : (
        <p className="text-center text-gray-500 mt-6">
           No games match your search.
        </p>
    )} 
            </div>
        </div>
    // </div>
  )
}

export default Home