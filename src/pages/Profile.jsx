
import { useState, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
// Available game genres
const genres = [
  "Action",
  "Party",
  "Puzzle",
  "Simulation",
  "Shooting",
  "Sports"
];

// Empty form
const emptyFormData = {
  name: "",
  email: "",
  favoriteGenre: "",
  bio: ""
};

function Profile() {

  // // Store saved profile
  // const [profile, setProfile] = useState(() => {
  //   return JSON.parse(localStorage.getItem("profile")) || null;
  // });

  // // Store form input values
  // const [formData, setFormData] = useState(() => {
  //   return JSON.parse(localStorage.getItem("profile")) || emptyFormData;
  // });

   const [profile, setProfile] = useLocalStorage('profile', null)
  const [formData, setFormData] = useState(profile || emptyFormData)
  // Save profile in localStorage
  // useEffect(() => {
  //   if (profile) {
  //     localStorage.setItem("profile", JSON.stringify(profile));
  //   }
  // }, [profile]);

  // Handle input changes
  function onChangeHandler(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  // Handle form submission
  function onSubmitHandler(e) {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please enter your name and email");
      return;
    }

    setProfile(formData);
    alert("Profile saved successfully!");
  }

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-8">

      <div className="max-w-2xl mx-auto">

        <h1 className="text-2xl font-bold mb-6">
          Gamer Profile
        </h1>

        {/* Profile Form */}
        <form
          onSubmit={onSubmitHandler}
          className="bg-white p-6 rounded-lg shadow-sm space-y-4"
        >

          {/* Name */}
          <div>
            <label className="block font-medium mb-1">
              Name:
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={onChangeHandler}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium mb-1">
              Email:
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={onChangeHandler}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* Favorite Genre */}
          <div>
            <label className="block font-medium mb-1">
              Favorite Genre:
            </label>

            <select
              name="favoriteGenre"
              value={formData.favoriteGenre}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded-md px-4 py-2"
            >
              <option value="">Select genre</option>

              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Bio */}
          <div>
            <label className="block font-medium mb-1">
              Bio:
            </label>

            <textarea
              name="bio"
              placeholder="Tell us about yourself"
              value={formData.bio}
              onChange={onChangeHandler}
              rows="4"
              className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none"
            />
          </div>

          {/* Save / Update Button */}
          <button
            type="submit"
            className="bg-orange-500 text-white px-5 py-2 rounded-md hover:bg-orange-600"
          >
            {profile ? "Update profile" : "Save profile"}
          </button>

        </form>

        {/* Display Saved Profile */}
        {profile && (
          <div className="bg-white p-6 rounded-lg shadow-sm mt-6">

            <h2 className="text-xl font-bold mb-2">
              {profile.name}
            </h2>

            <p className="text-gray-600">
              {profile.email}
            </p>

            <p className="mt-2">
              Favorite genre:{" "}
              <span className="text-orange-600 font-semibold">
                {profile.favoriteGenre || "Not selected"}
              </span>
            </p>

            <p className="mt-2 text-gray-700">
              {profile.bio || "No bio added"}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default Profile;







// import { useState, useEffect } from "react"

// function Profile() {

//   const emptyFormData = {
//     name: "",
//     email: "",
//     favoriteGenre: "",
//     bio: ""
//   }
// //stores the saved profiles
//   const [profile, setProfile] = useState(()=> JSON.parse(localStorage.getItem("profile")) || null)
//   //stores what user types in form
//   const [formData, setFormData] = useState(()=> JSON.parse(localStorage.getItem("profile")) || emptyFormData)

//   return (
//     <div className="border border-b-2 mx-auto px-6 py-6 border-white">
//       <h1 className="text-2xl font-bold ">Gamer Profile</h1>

//       <div>
//         <label className="block items-center justify-centerfont-semibold mb-1">
//           Name:
      
//         <input type="text"
//         name="name"
//         placeholder="Enter Your Name.."
//         value={formData.name}
//         onChange={(e) => 
//           setFormData({...formData, name: e.target.value})
//         }
//         className="w-180 border border-gray-300 rounded-md px-2 py-2 outline-none focus:ring-1 focus:ring-orange-400"
//         ></input>
//         </label>

//         <input type="email"
//         name="email"
//         placeholder="Enter your email"
//         value={formData.email}
//         onChange={(e) => 
//           setFormData({...formData,email: e.target.value})
//         }
//         className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400"
//         ></input>
//       </div>
//     </div>
//   )
// }

// export default Profile