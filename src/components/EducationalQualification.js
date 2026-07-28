import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Education.css";

function EducationalQualification() {
  const [qualifications, setQualifications] = useState([]);

  useEffect(() => {
    const fetchQualifications = async () => {
      try {
        const docRef = doc(db, "Qualification", "details");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          setQualifications(
            Array.isArray(data.Qualification)
              ? data.Qualification
              : []
          );
        }
      } catch (error) {
        console.error("Error fetching qualifications:", error);
      }
    };

    fetchQualifications();
  }, []);

  return (
    <div className="education-container">
      <h2 className="education-title">
        🎓 Educational Qualification
      </h2>

      <table className="edu-table">
        <thead>
          <tr>
            <th>Qualification</th>
            <th>Board/University</th>
            <th>Institute&Place</th>
            <th>Year of Passing</th>
            <th>Class & % Marks</th>
          </tr>
        </thead>

        <tbody>
          {qualifications.map((item, index) => (
            <tr key={index}>
              <td>{item.Qualification}</td>
              <td>{item.Board}</td>
              <td>{item.Institute}</td>
              <td>{item.Year}</td>
              <td>{item.Marks || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EducationalQualification;