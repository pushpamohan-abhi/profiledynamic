import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Skills.css";

function Skills() {

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchSkills = async () => {

      try {

        const docRef = doc(db, "skills", "details");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          const data = docSnap.data();
          setSkills(data.skills || []);

        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchSkills();

  }, []);

  return (

    <div className="skills-container">

      <h2 className="skills-title">
        SKILLS & EXPERTISE
      </h2>

      {loading ? (

        <p>Loading...</p>

      ) : (

        <ul className="skills-list">

          {skills.map((skill, index) => (
            <li key={index}>
              {skill}
            </li>
          ))}

        </ul>

      )}

    </div>

  );
}

export default Skills;