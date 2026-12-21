import { Search } from "lucide-react";

function SearchBar({ search, setSearch }) {

  return (
    <div className="search-box">

      <Search size={20} />

      <input
        type="text"
        placeholder="Search by name, email or course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;