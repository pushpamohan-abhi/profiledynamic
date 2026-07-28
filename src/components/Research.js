import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Research.css";

function Research() {

    const [publications, setPublications] = useState([]);
    const [presented, setPresented] = useState([]);
    const [patents, setPatents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchResearch = async () => {

            try {

                // Changed collection name
                const docRef = doc(db, "BeyondCurricular", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    setPublications(data.publication || []);
                    setPresented(data.Presented || []);
                    setPatents(data.Patent || []);

                }

            } catch (error) {

                console.error("Error fetching research data:", error);

            } finally {

                setLoading(false);

            }
        };

        fetchResearch();

    }, []);

    if (loading) {
        return <h2 className="loading-text">Loading...</h2>;
    }

    return (

        <div className="research-container">

            <h1 className="research-title">
                RESEARCH
            </h1>

            <div className="research-section">
                <h2>📘 Publications</h2>

                <ol className="research-list">
                    {publications.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ol>
            </div>

            <div className="research-section">
                <h2>🎤 Papers Presented</h2>

                <ol className="research-list">
                    {presented.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ol>
            </div>

            <div className="research-section">
                <h2>🏅 Patents Filed & Published</h2>

                <ol className="research-list">
                    {patents.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ol>
            </div>

        </div>
    );
}

export default Research;