// UserProvider.jsx
import { useState, useEffect } from "react";
import { UserContext } from "./UserContext";

function UserProvider({ children }) {
  const [userDetails, setUserDetails] = useState([]);
  
  const getUserDetails = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setUserDetails(data);
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  return (
    <UserContext.Provider
      value={{ userDetails  }}
    >
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
