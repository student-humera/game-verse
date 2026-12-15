import { NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white text-white">
      <h2 className="text-2xl font-bold text-black">Game<span className="text-2xl font-bold text-orange-500">Verse</span></h2>

      <div className="flex gap-6">
        
        <NavLink to='/'
        end
        className={({ isActive }) => 
        isActive ? "text-orange-500 border-b" : "text-gray-700"}
        >
        Home
        </NavLink>
       <NavLink to='/favorites'
       className={({ isActive }) =>
         isActive ? "text-orange-600 font-bold" : "text-gray-700"}
       >
        Favorites
       </NavLink>

       <NavLink
       to='/profile'
       className={({ isActive }) =>
    isActive ? "text-orange-600 font-bold" : "text-gray-700"}
       >
        Profile
       </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;