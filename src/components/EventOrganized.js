import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./EventOrganized.css";

function EventOrganized() {

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchEvents = async () => {

            try {

                const docRef = doc(db, "Events", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    let eventList = data.events || [];

                    // Sort by year (latest first)
                    eventList.sort((a, b) => {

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

                    setEvents(eventList);
                }

            } catch (error) {

                console.error("Error fetching events:", error);

            } finally {

                setLoading(false);
            }
        };

        fetchEvents();

    }, []);

    return (

        <div className="event-container">

            <h2 className="event-title">
                EVENTS ORGANIZED
            </h2>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : events.length > 0 ? (

                <ul className="event-list">

                    {events.map((event, index) => (
                        <li key={index}>
                            {event}
                        </li>
                    ))}

                </ul>

            ) : (

                <p className="loading-text">
                    No events found.
                </p>

            )}

        </div>

    );
}

export default EventOrganized;