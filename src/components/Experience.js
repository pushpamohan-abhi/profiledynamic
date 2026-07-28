import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Experience.css";

function Experience() {
  const location = useLocation();
  const type = new URLSearchParams(location.search).get("type");

  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const docRef = doc(db, "Experience", "details");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          if (type === "teaching") {
            setTitle("📘 Teaching Experience");
            setItems(data.Teaching || []);
          }
          else if (type === "industries") {
            setTitle("🏢 Industrial Experience");
            setItems(data.industries || []);
          }
        }
      } catch (error) {
        console.error("Error fetching experience:", error);
      }
    };

    fetchExperience();
  }, [type]);

  return (
    <div className="experience-container">

      <h2 className="experience-title">
        {title}
      </h2>

      <ul className="experience-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

    </div>
  );
}

export default Experience;