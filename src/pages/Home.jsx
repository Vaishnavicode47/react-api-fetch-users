import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="home-card">

        <h1>👥 User Management</h1>

        <p>
          Fetch and view user details using
          <br />
          React, Axios and REST API.
        </p>

        <Link to="/users">
          <button className="view-btn">
            🚀 View Users
          </button>
        </Link>

      </div>
    </div>
  );
}

export default Home;