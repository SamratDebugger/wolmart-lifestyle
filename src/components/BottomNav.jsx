import { Link } from "react-router";
import menus from "../../menus.json";

export default function BottomNav() {
  return (
    <header data-theme="light" className="bg-base-100 hidden lg:block ">
      <div className="flex justify-center max-w-360 px-5 mx-auto ">
        <ul className="menu menu-vertical lg:menu-horizontal ">
          {menus.map((menu) => (
            <li key={menu.id}>
              <Link to={menu.link}>{menu.category}</Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
