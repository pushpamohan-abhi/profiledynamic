import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./ResourcePerson.css";

function ResourcePerson() {

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchActivities = async () => {

            try {

                const docRef = doc(db, "ResourcePerson", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    let activityList = data.activities || [];

                    // Sort by year (latest first)
                    activityList.sort((a, b) => {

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

                    setActivities(activityList);
                }

            } catch (error) {

                console.error("Error fetching activities:", error);

            } finally {

                setLoading(false);
            }
        };

        fetchActivities();

    }, []);

    return (

        <div className="resource-container">

            <h2 className="resource-title">
                AS RESOURCE PERSON
            </h2>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : activities.length > 0 ? (

                <ul className="resource-list">

                    {activities.map((item, index) => (
                        <li key={index}>
                            {item}
                        </li>
                    ))}

                </ul>

            ) : (

                <p className="loading-text">
                    No activities found.
                </p>

            )}

        </div>
    );
}

export default ResourcePerson;