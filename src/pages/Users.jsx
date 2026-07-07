import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="users-container">

      <div className="header">

        <h1>User Dashboard</h1>

        <Link to="/">
          <button className="back-btn">← Back</button>
        </Link>

      </div>

      <div className="table-card">

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
              <th>Company</th>
              <th>City</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id}>

                <td>{user.id}</td>

                <td>{user.name}</td>

                <td>{user.username}</td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>{user.website}</td>

                <td>{user.company.name}</td>

                <td>{user.address.city}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Users;