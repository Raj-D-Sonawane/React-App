import { useEffect, useState } from "react";
import "./UserList.css"; // Import CSS
import { useNavigate } from "react-router";

export default function UserList() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const url = "http://localhost:3000/users";
      let response = await fetch(url);
      response = await response.json();
      setUserData(response);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await fetch(`http://localhost:3000/users/${id}`, { method: "DELETE" });
      setUserData(userData.filter((user) => user.id !== id));
    }
  };

  const editUser = (id) => {
    navigate("/edit/" + id);
  };

  return (
    <div className="container">
      <h1 className="title">Users Table</h1>
      {loading ? (
        <p className="loading">Loading data...</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
                  <button
                    className="btn delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>

                  <button
                    className="btn delete-btn"
                    onClick={() => editUser(user.id)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
