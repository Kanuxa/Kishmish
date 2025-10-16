import React, { useState } from "react";
import { Bell, Search, Sun, Moon, X } from "lucide-react";
import { useDarkMode } from "../../hooks/useDarkMode";
import { useUser } from "../../contexts/UserContext";

const Header = ({ setIsNotificationOpen }) => {
  const { userData } = useUser();
  const [darkMode, setDarkMode] = useDarkMode();
  const [searchValue, setSearchValue] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notifications] = useState(3); // Mock notification count

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && searchValue.trim()) {
      console.log("Searching for:", searchValue);
      // Add your search logic here
    }
  };

  const clearSearch = () => {
    setSearchValue("");
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 transition-colors">
      <div className="flex items-center justify-between">
        {/* Enhanced Search */}
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                isSearchFocused ? "text-green-500" : "text-gray-400"
              }`}
              size={20}
            />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              onKeyDown={handleSearchSubmit}
              aria-label="Search jobs"
              placeholder="Axtar..."
              className={`w-full pl-10 pr-10 py-2.5 border rounded-lg transition-all duration-200 bg-white text-gray-900 placeholder-gray-400 ${
                isSearchFocused
                  ? "border-green-500 ring-2 ring-green-500 ring-opacity-20"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            />
            {searchValue && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Clear search"
              >
                <X size={16} className="text-gray-400" />
              </button>
            )}
          </div>
        </div>

        {/* Enhanced Actions */}
        <div className="flex items-center space-x-3 ml-4">
          {/* Notifications with badge */}
          <button
            aria-label={`Notifications${
              notifications > 0 ? ` (${notifications} unread)` : ""
            }`}
            onClick={() => setIsNotificationOpen(true)}
            className="relative p-2 rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-green-500 focus:outline-none group"
          >
            <Bell
              size={20}
              className="text-gray-600 group-hover:text-gray-800 transition-colors"
            />
            {userData.notifications?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-medium animate-pulse">
                {userData.notifications?.length > 9 ? "9+" : userData.notifications?.length}
              </span>
            )}
          </button>

          {/* Enhanced Dark Mode Toggle */}
          <button
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            onClick={() => setDarkMode(!darkMode)}
            className="relative p-2 rounded-full hover:bg-gray-100-700 transition-all duration-200 focus:ring-2 focus:ring-green-500 focus:outline-none group overflow-hidden"
          >
            <div className="relative w-5 h-5">
              <Sun
                size={20}
                className={`absolute inset-0 text-yellow-500 transition-all duration-300 ${
                  darkMode
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 rotate-180 scale-0"
                }`}
              />
              <Moon
                size={20}
                className={`absolute inset-0 text-gray-600 group-hover:text-gray-800-gray-200 transition-all duration-300 ${
                  darkMode
                    ? "opacity-0 -rotate-180 scale-0"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Search suggestions overlay */}
      {isSearchFocused && searchValue && (
        <div className="absolute top-full left-6 right-6 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-w-lg">
          <div className="p-2">
            <div className="px-3 py-2 text-sm text-gray-500 border-b border-gray-100">
              Suggestions
            </div>
            <div className="py-1">
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50-700 rounded text-sm text-gray-700 transition-colors">
                {searchValue} in Jobs
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50-700 rounded text-sm text-gray-700 transition-colors">
                {searchValue} in Talent
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
