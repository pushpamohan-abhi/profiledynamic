import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./ResearchGrant.css";

function ResearchGrant() {

    const [submitted, setSubmitted] = useState([]);
    const [sanctioned, setSanctioned] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchData = async () => {

            try {

                const docRef = doc(db, "ResearchGrant", "details");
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

                    setSubmitted(
                        sortByYear(data.submitted || [])
                    );

                    setSanctioned(
                        sortByYear(data.sanctioned || [])
                    );
                }

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, []);

    return (

        <div className="research-container">

            <h1 className="research-title">
                RESEARCH GRANT PROPOSALS
            </h1>

            {loading ? (

                <p>Loading...</p>

            ) : (

                <>

                    <div className="research-section">

                        <h2>
                            📌 PROPOSALS SUBMITTED
                        </h2>

                        <ul className="research-list">

                            {submitted.map((item, index) => (

                                <li key={index}>
                                    {item}
                                </li>

                            ))}

                        </ul>

                    </div>


                    <div className="research-section">

                        <h2>
                            ✅ PROPOSALS SANCTIONED & EXECUTED
                        </h2>

                        <ul className="research-list">

                            {sanctioned.map((item, index) => (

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

export default ResearchGrant;