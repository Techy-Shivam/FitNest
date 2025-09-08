import { createContext, useEffect, useState, useContext } from "react";
import { clothes_list } from "../assets/assets";
import { userDataContext } from "./UserContext";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const { userData } = useContext(userDataContext);
  const url = "https://fitnest-elyd.onrender.com/";

  // add to cart
  const addtoCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev, [itemId]: (prev[itemId] || 0) + 1 };
      return updated;
    });
  };

  // remove from cart
  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  // total amount
  const getTotalCartAmount = () => {
    return Object.entries(cartItems).reduce((total, [itemId, qty]) => {
      const item = clothes_list.find((p) => p._id === itemId);
      return item ? total + item.price * qty : total;
    }, 0);
  };

  useEffect(() => {
    if (userData) {
      axios
        .get(url + "/api/user/cart", { withCredentials: true })
        .then((res) => {
          setCartItems(res.data.cart || {});
        })
        .catch(() => setCartItems({}));
    } else {
      const storedCart = localStorage.getItem("guestCart");
      setCartItems(storedCart ? JSON.parse(storedCart) : {});
    }
  }, [userData]);

  useEffect(() => {
    if (userData) {
      axios.post(
        url + "/api/user/cart",
        { cart: cartItems },
        { withCredentials: true }
      );
    } else {
      localStorage.setItem("guestCart", JSON.stringify(cartItems));
    }
  }, [cartItems, userData]);

  const contextValue = {
    clothes_list,
    cartItems,
    setCartItems,
    addtoCart,
    removeFromCart,
    getTotalCartAmount,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
