import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./Contact.css";

function Contact() {

    const [contact, setContact] = useState(null);

    useEffect(() => {

        const fetchContact = async () => {

            const docRef = doc(db, "Contact", "details");
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setContact(docSnap.data());
            }

        };

        fetchContact();

    }, []);

    if (!contact) {
        return <h2 className="loading">Loading...</h2>;
    }

    return (

        <div className="contact-container">

            <h1 className="contact-title">
                CONTACT & FACULTY IDENTIFIERS
            </h1>

            <div className="contact-card">

                <h2>📧 Contact Information</h2>

                <p>
                    <strong>Email:</strong> {contact.email}
                </p>

                <p>
                    <strong>Mobile:</strong> {contact.mobile}
                </p>

                <p>
                    <strong>LinkedIn:</strong>
                    <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noreferrer"
                    >
                        View Profile
                    </a>
                </p>

                <h2>🎓 Faculty Identifiers</h2>

                <p>
                    <strong>ORCID:</strong> {contact.orcid}
                </p>

               <p>
    <strong>Google Scholar:</strong>

    <a
        href={`https://scholar.google.com/citations?hl=en&user=oxRQWikAAAAJ`}
        target="_blank"
        rel="noopener noreferrer"
    >
        View Profile
    </a>
</p>

                <p>
    <strong>Scopus ID:</strong> {contact.scopus}
</p>

<p>
    <strong>VTU Guide:</strong> {contact.vtuGuide}
</p>

               <p>
  <strong>Vidwan:</strong>{" "}
  <a
    href={`https://vidwan.inflibnet.ac.in/profile/454674`} 
        target="_blank"
        rel="noopener noreferrer"
      >
    View Profile
  </a>
</p>
    <p>
  <strong>ResearchGate:</strong>{" "}
  <a
    href={'https://www.researchgate.net/profile/Pushpa-Mohan-2'}
    target="_blank"
    rel="noopener noreferrer"
  >
    View Profile
  </a>
</p>    


        </div>
          </div>
    );
}

export default Contact;