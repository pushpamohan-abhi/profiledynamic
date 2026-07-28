import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Membership.css";

function Membership() {

    const [memberships, setMemberships] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchMemberships = async () => {

            try {

                const docRef = doc(db, "MemberShip", "details");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {

                    const data = docSnap.data();

                    setMemberships(data.memberships || []);
                }

            } catch (error) {

                console.error("Error fetching memberships:", error);

            } finally {

                setLoading(false);
            }
        };

        fetchMemberships();

    }, []);

    return (

        <div className="membership-container">

            <h1 className="membership-title">
                PROFESSIONAL MEMBERSHIP
            </h1>

            {loading ? (

                <p className="loading-text">
                    Loading...
                </p>

            ) : memberships.length > 0 ? (

                <ul className="membership-list">

                    {memberships.map((item, index) => (

                        <li key={index}>
                            {item}
                        </li>

                    ))}

                </ul>

            ) : (

                <p className="loading-text">
                    No memberships found.
                </p>

            )}

        </div>

    );
}

export default Membership;