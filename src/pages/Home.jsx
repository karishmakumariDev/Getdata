import React from 'react'
import { useEffect, useState } from "react";
export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        console.log(data);
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>User List</h2>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Data */}
      {!loading && !error && (
        <ul>
          {users.map((user) => (
            <li key={user.id} style={{ marginBottom: "15px" }}>
              <strong>Name:</strong> {user.name} <br />
              <strong>Username:</strong> {user.username} <br />
              <strong>Email:</strong> {user.email} <br />

              <strong>Address:</strong>
              {user.address.street}, {user.address.suite}, {user.address.city} -{" "}
              {user.address.zipcode}
            </li>
          ))}
        </ul>

      )}
    </div>
  );
}

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyB4nyvVmqhTeHbSxJxxGX_-jIMcPcfOo7s",
//   authDomain: "crud-operation-69f5b.firebaseapp.com",
//   projectId: "crud-operation-69f5b",
//   storageBucket: "crud-operation-69f5b.firebasestorage.app",
//   messagingSenderId: "561283123032",
//   appId: "1:561283123032:web:32973eb65417d7c37ec72d",
//   measurementId: "G-JPP5DCE8G9"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);