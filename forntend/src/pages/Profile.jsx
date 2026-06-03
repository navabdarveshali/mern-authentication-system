import { useEffect, useState } from "react";
import api from "../api/axios";
import {useNavigate} from "react-router-dom";

import {useAuth} from "../context/AuthContext";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {

      const token =
        localStorage.getItem(
          "accessToken"
        );

      const response =
        await api.get(
          "/profile",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setUser(response.data.data);

    } catch (error) {

      console.error(error);

    }
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }
  const handleLogout = () => {

  logout();

  navigate("/login");

};

  return (
    <div>
      <h1>Profile</h1>

      <p>Name: {user.name}</p>

      <p>Email: {user.email}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
    
  );
};

export default Profile;