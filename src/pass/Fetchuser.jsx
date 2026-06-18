import React, { useEffect, useState } from "react";

function Fetchuser() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);
  return (
    <div>
      <table border='1'>
        <thead>
          <tr>
            <th> name</th>
            <th>username</th>
            <th>email:</th>
          </tr>
        </thead>

        <tbody>
          {user.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Fetchuser;
