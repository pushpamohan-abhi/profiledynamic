import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Awards.css";

function Awards() {

    const [awards, setAwards] = useState([]);
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchData = async () => {

            try {

                const docRef = doc(db, "Awards", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    const sortByYear = (arr) => {

                        return [...arr].sort((a, b) => {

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

                    };

                    setAwards(
                        sortByYear(data.awards || [])
                    );

                    setAchievements(
                        sortByYear(data.achievements || [])
                    );
                }

            } catch (error) {

                console.error("Error:", error);

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, []);

    return (

        <div className="awards-container">

            <h1 className="awards-title">
                AWARDS & ACHIEVEMENTS
            </h1>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : (

                <>

                    <div className="award-section">

                        <h2>
                            🏆 AWARDS
                        </h2>

                        <ul className="award-list">

                            {awards.map((item, index) => (

                                <li key={index}>
                                    {item}
                                </li>

                            ))}

                        </ul>

                    </div>


                    <div className="award-section">

                        <h2>
                            🎓 ACHIEVEMENTS
                        </h2>

                        <ul className="award-list">

                            {achievements.map((item, index) => (

                                <li key={index}>
                                    {item}
                                </li>

                            ))}

                        </ul>

                    </div>

                </>

            )}

        </div>

    );
}

export default Awards;