import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "@/redux/userSlice";

const Navbar = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const accessToken = localStorage.getItem("accessToken");
console.log("TOKEN:", accessToken);
  const { user } = useSelector((store) => store.user);

  const logouthandle = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/v1/user/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);

        dispatch(setUser(null));
        localStorage.removeItem("accessToken");

        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error("Logout failed");
    }
  };

  return (
    <header className="bg-pink-50 fixed w-full z-20 border-b border-pink-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4">
        {/* logo */}
        <Link to="/">
          <img src="/Ekart1.png" alt="logo" className="w-24" />
        </Link>

        {/* nav */}
        <nav className="flex gap-10 items-center">
          <ul className="flex gap-7 items-center text-xl font-semibold">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>

            {/* ✅ Clean user display */}
            {user && (
              <li>
                <Link to="/profile">Hello, {user.firstName}</Link>
              </li>
            )}
          </ul>

          {/* cart */}
          <Link to="/cart" className="relative">
            <ShoppingCart />
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              0
            </span>
          </Link>

          {/* auth */}
          {user ? (
            <Button
              onClick={logouthandle}
              className="bg-pink-600 text-white hover:bg-blue-500 duration-300 cursor-pointer"
            >
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button className="w-20 bg-linear-to-tr from-blue-600 to-purple-600 text-white">
                Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
