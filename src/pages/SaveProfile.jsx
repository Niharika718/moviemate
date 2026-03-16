// import { useLocation, useNavigate } from "react-router-dom";


// const saveProfile = async () => {
//     const navigate = useNavigate();
//   const user = auth.currentUser;

//   if (!user) {
//     alert("User not logged in");
//     return;
//   }

//   try {
//     await setDoc(doc(db, "profiles", user.uid), {
//       name: profileData.name,
//       age: profileData.age,
//       gender: profileData.gender,
//       genres: genres,
//       actors: actors
//     });

//     alert("Profile saved successfully!");

//     navigate("/home");   // go to home page
//   } catch (error) {
//     console.error(error);
//   }
// };