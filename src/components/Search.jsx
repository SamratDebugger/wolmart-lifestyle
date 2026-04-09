import { FaMagnifyingGlass } from "react-icons/fa6";

export default function Search() {
  return (
    <label data-theme="light" className="input w-full">
      <FaMagnifyingGlass className="h-[1em] opacity-50" />
      <input type="search" required placeholder="Search" />
    </label>
  );
}
