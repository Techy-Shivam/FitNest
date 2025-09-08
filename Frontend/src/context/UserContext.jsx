// src/context/UserContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { authDataContext } from './ContextApi';
import axios from 'axios';

export const userDataContext = createContext();

const UserContext = ({ children }) => {
  const [userData, setuserData] = useState(null); // use null for logged-out
  const { url } = useContext(authDataContext);

  const getCurrentUser = async () => {
    try {
      const result = await axios.get(url + '/api/user/getcurrentusers', { withCredentials: true });
      setuserData(result.data.user || null);
    } catch (error) {
        if (error.response && error.response.status === 401) {
      setuserData(null);
    } else {
      console.error("getCurrentUser error:", error?.response?.data || error.message || error);
    };
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []); // run once on mount

  const value = {
    userData,
    setuserData,
    getCurrentUser
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
};

export default UserContext;
