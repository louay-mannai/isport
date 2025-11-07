import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/users/2")
      .then(response => setUser(response.data))
      .catch(error => console.error(error));
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Password: {user.password}</p>
      <h3>Past Events:</h3>
      <ul>
        {user.events.past.map((event, index) => (
          <li key={index}>{event}</li>
        ))}
      </ul>
      <h3>Future Events:</h3>
      <ul>
        {user.events.future.map((event, index) => (
          <li key={index}>{event}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
