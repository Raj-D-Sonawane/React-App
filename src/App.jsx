import { NavLink, Route, Routes } from "react-router";
import UserList from "./UserList";
import UserAdd from "./UserAdd";
import UserEdit from "./UserEdit";
import Vali from "./Vali";
import "./App.css"; // Import CSS

export default function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <ul className="nav-list">
          <li>
            <NavLink to="/" className="nav-link" activeclassname="active">
              User List
            </NavLink>
          </li>
          <li>
            <NavLink to="/add" className="nav-link" activeclassname="active">
              Add User
            </NavLink>
          </li>
          <li>
            <NavLink to="/vali" className="nav-link" activeclassname="active">
              Validation
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="content">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/add" element={<UserAdd />} />
          <Route path="/vali" element={<Vali />} />
          <Route path="/edit/:id" element={<UserEdit />} />
        </Routes>
      </div>
    </div>
  );
}
