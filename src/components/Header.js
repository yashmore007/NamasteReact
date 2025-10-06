import { useContext, useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");

  const isOnline = useOnlineStatus();

  const { loggedInUser } = useContext(UserContext);

  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between shadow-md bg-gray-300">
      <div className="divContainer">
        <img className="w-32" src={LOGO_URL} alt="app logo" />
      </div>

      <div className="nav-items flex items-center">
        <ul className="flex">
          <li className="mpnavbar">online Status : {isOnline ? "🟢" : "🔴"}</li>
          <li className="mpnavbar">
            <Link to="/">Home</Link>
          </li>
          <li className="mpnavbar">
            <Link to="/about">About Us</Link>
          </li>
          <li className="mpnavbar">
            <Link to="/contactUs">contact us</Link>
          </li>

          <li className="mpnavbar">
            <Link to="/grocery">Grocery</Link>
          </li>

          <li className="mpnavbar font-bold text-xl">
            <Link to="/cart">cart ({cartItems.length} items)</Link>
          </li>
          <button
            onClick={() => {
              btnName === "Login" ? setBtnName("Logout") : setBtnName("Login");
            }}
            className="mpnavbar login-btn"
          >
            {btnName}
          </button>

          <li className="mpnavbar font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
