import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";

// Example quotes array
const quotes = [
  "Shop till you drop!",
  "Happiness is a full shopping bag.",
  "Life is short, buy the shoes!",
  "Every day is a sale day!"
];

const Home = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async () => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);
        setUserData(docSnap.data());
        setLoading(false);
      } else {
        setLoading(false);
      }
    });
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const logOut = () => {
    localStorage.removeItem("access_token");
    window.location.href = "/";
  };

  if (loading) {
    // Shimmer / placeholder UI
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4" style={{ width: "350px" }}>
          <div className="placeholder-glow">
            <span className="placeholder col-12 mb-2"></span>
            <span className="placeholder col-12 mb-2"></span>
            <span className="placeholder col-12 mb-2"></span>
            <span className="placeholder col-12"></span>
          </div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return <h1>User not found!</h1>;
  }

 
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card text-center p-4 shadow" style={{ width: "400px" }}>
        <h2 className="card-title mb-3">Hi, {userData.name}</h2>
        <p className="card-text mb-1"><strong>Email:</strong> {userData.email}</p>
        <p className="card-text mb-3"><strong>Mobile:</strong> {userData.mobile}</p>
        <p className="card-text fst-italic">"{randomQuote}"</p>
        <button onClick={logOut} className="btn btn-danger mt-3">Log Out</button>
      </div>
    </div>
  );
};

export default Home;
