import { FaBalanceScaleLeft } from "react-icons/fa";
import {
  FaBagShopping,
  FaBarsStaggered,
  FaRegHeart,
  FaUser,
} from "react-icons/fa6";
import { Link } from "react-router";
import Search from "./Search";

export default function TopNav() {
  return (
    <header className="bg-base-100 shadow-sm py-2">
      <div className="navbar  max-w-360 mx-auto gap-10 px-5">
        <div className="navbar-start w-full lg:w-auto">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <FaBarsStaggered className="size-5" />
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <Link to="/" className="">
            <img
              className="max-w-40"
              src="/assets/images/logo.png"
              alt="logo"
            />
          </Link>
        </div>
        <div className="navbar-center flex-1 hidden lg:flex">
          <Search />
        </div>
        <div className="navbar-end w-auto">
          <Link className="btn btn-ghost btn-square hover:btn-warning btn-lg max-md:hidden">
            <FaUser />
          </Link>
          <Link className="btn btn-ghost btn-square hover:btn-warning btn-lg max-md:hidden">
            <FaRegHeart />
          </Link>
          <Link className="btn btn-ghost btn-square hover:btn-warning btn-lg max-md:hidden">
            <FaBalanceScaleLeft />
          </Link>
          <button className="btn btn-ghost btn-square hover:btn-warning btn-lg">
            <FaBagShopping />
          </button>
        </div>
      </div>
      <div className="lg:hidden p-5 ">
        <Search />
      </div>
    </header>
  );
}
