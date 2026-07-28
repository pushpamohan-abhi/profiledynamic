import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./About.css";

function About() {
  const [about, setAbout] = useState([]);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const docRef = doc(db, "about", "details");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          console.log("About Data:", data);

          setAbout(
            Array.isArray(data.points)
              ? data.points
              : []
          );
        } else {
          console.log("Document not found");
        }
      } catch (error) {
        console.error("Firebase Error:", error);
      }
    };

    fetchAbout();
  }, []);

  return (
    <div className="container card">
      <h2>About Me</h2>

      {about.length > 0 ? (
        <ul className="about-list">
          {about.map((item, index) => (
            <li key={index}>
              ⭐ {item}
            </li>
          ))}
        </ul>
      ) : (
        <p>No About data found.</p>
      )}
    </div>
  );
}

export default About;