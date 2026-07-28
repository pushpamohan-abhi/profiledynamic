import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Consultancy.css";

function Consultancy() {

    const [consultancy, setConsultancy] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchConsultancy = async () => {

            try {

                const docRef = doc(db, "Consultancy", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();
                    let consultancyData = data.consultancy || [];

                    // Sort by year (latest first)
                    consultancyData.sort((a, b) => {

                        const yearsA = a.match(/\d{4}/g);
                        const yearsB = b.match(/\d{4}/g);

                        const yearA = yearsA
                            ? Math.max(...yearsA.map(Number))
                            : 0;

                        const yearB = yearsB
                            ? Math.max(...yearsB.map(Number))
                            : 0;

                        return yearB - yearA;

                    });

                    setConsultancy(consultancyData);
                }

            } catch (error) {

                console.error("Error fetching consultancy data:", error);

            } finally {

                setLoading(false);

            }
        };

        fetchConsultancy();

    }, []);

    return (

        <div className="consultancy-container">

            <h1 className="consultancy-title">
                CONSULTANCY OPPORTUNITIES
            </h1>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : consultancy.length > 0 ? (

                <ul className="consultancy-list">

                    {consultancy.map((item, index) => (

                        <li key={index}>
                            {item}
                        </li>

                    ))}

                </ul>

            ) : (

                <p className="loading-text">
                    No consultancy details found.
                </p>

            )}

        </div>

    );
}

export default Consultancy;