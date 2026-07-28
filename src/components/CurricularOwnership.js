import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./CurricularOwnership.css";

function CurricularOwnership() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const docRef = doc(db, "curriculum", "details");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          setSubjects(
            Array.isArray(data.subjects)
              ? data.subjects
              : []
          );
        }
      } catch (error) {
        console.error("Error fetching subjects:", error);
      }
    };

    fetchSubjects();
  }, []);

  return (
    <div className="curricular-container">

      <h2 className="curricular-title">
        📚 CURRICULAR OWNERSHIP
      </h2>

      {subjects.length > 0 ? (

        <ul className="curricular-list">
          {subjects.map((subject, index) => (
            <li key={index}>
              {subject}
            </li>
          ))}
        </ul>

      ) : (

        <p>No subjects found.</p>

      )}

    </div>
  );
}

export default CurricularOwnership;