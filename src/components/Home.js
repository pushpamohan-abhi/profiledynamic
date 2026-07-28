import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

import "./Home.css";
import pushpa from "./images/pushpa.jpeg";

function Home() {

  const [profile, setProfile] = useState({});

  useEffect(() => {

    const fetchProfile = async () => {

      const docRef = doc(db, "profile", "details");

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProfile(docSnap.data());
      }

    };

    fetchProfile();

  }, []);

  return (

    <div className="home-container">

      <div className="profile-card">

        <img
          src={pushpa}
          alt="Profile"
          className="profile-image"
        />

        <h1 className="name">
          {profile.name}
        </h1>

        <div className="designation">
          {profile.Designation}
        </div>

        <div className="info">
          📘 {profile.Department}
        </div>

        <div className="info">
          🎓 {profile.College}
        </div>

        <div className="info">
          ✉️ {profile.Email}
        </div>

        <div className="specialization">
          Artificial Intelligence |
          Data Science |
          Blockchain Technology |
          IoT |
          Cyber Security
        </div>

      </div>

    </div>

  );
}

export default Home;