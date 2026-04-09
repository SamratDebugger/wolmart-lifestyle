import { FaBalanceScaleLeft } from "react-icons/fa";
import { FaHeart, FaHouse, FaUser } from "react-icons/fa6";
import { NavLink } from "react-router";

export default function Dock() {
  return (
    <div className="dock md:hidden">
      <NavLink
        className={({ isActive }) => (isActive ? "dock-active" : "")}
        to="/"
      >
        <FaHouse className="size-[1.2em]" />
        <span className="dock-label">Home</span>
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "dock-active" : "")}
        to="/login"
      >
        <FaUser className="size-[1.2em]" />
        <span className="dock-label">Account</span>
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "dock-active" : "")}
        to="/wishlist"
      >
        <FaHeart className="size-[1.2em]" />
        <span className="dock-label">Wishlist</span>
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "dock-active" : "")}
        to="/compare"
      >
        <FaBalanceScaleLeft className="size-[1.2em]" />
        <span className="dock-label">Compare</span>
      </NavLink>
    </div>
  );
}
