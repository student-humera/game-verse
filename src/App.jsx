import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Favorites from './pages/Favorites.jsx'
import Profile from './pages/Profile.jsx'
import GameDetails from './pages/GameDetails.jsx'
import NotFound from './pages/NotFound.jsx'
import FavouritesProvider from './context/FavoritesProvider.jsx'


const router =createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'favorites',
        element: <Favorites />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'games/:id',
        element: <GameDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  }
])
function App() {
  return (
   <FavouritesProvider>
    <RouterProvider router={router}/>
   </FavouritesProvider>
  )
}

export default App
