import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Education.css";

function Education() {

  const [degrees, setDegrees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchEducation = async () => {

      try {

        const docRef = doc(db, "Education", "degree");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          const data = docSnap.data();

          setDegrees(
            Array.isArray(data.degrees)
              ? data.degrees
              : []
          );
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    };

    fetchEducation();

  }, []);

  return (

    <div className="education-container">

      <h2 className="education-title">
        🎓 Education
      </h2>

      {loading ? (

        <p className="loading-text">
          Loading...
        </p>

      ) : degrees.length > 0 ? (

        <ul className="education-list">

          {degrees.map((degree, index) => (
            <li key={index}>
              {degree}
            </li>
          ))}

        </ul>

      ) : (

        <p className="loading-text">
          No education data found.
        </p>

      )}

    </div>
  );
}

export default Education;