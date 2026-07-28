import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Roles.css";

function Roles() {

    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchRoles = async () => {

            try {

                const docRef = doc(db, "Roles", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    console.log("Roles Data:", data);

                    setRoles(
                        Array.isArray(data.roles)
                            ? data.roles
                            : []
                    );
                }

            } catch (error) {

                console.error("Error:", error);

            } finally {

                setLoading(false);
            }
        };

        fetchRoles();

    }, []);

    return (

        <div className="roles-container">

            <h2 className="roles-title">
                🎯 ROLES & RESPONSIBILITIES
            </h2>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : (

                <ul className="roles-list">

                    {roles.map((role, index) => (

                        <li key={index}>
                            {role}
                        </li>

                    ))}

                </ul>

            )}

        </div>
    );
}

export default Roles;