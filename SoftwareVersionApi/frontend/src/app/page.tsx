"use client";

import { useState, useEffect } from "react";
import { searchSoftwareVersion } from "@/../lib/api";

export default function Home() {
  const [software, setSoftware] = useState<{ name: string; version: string }[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (error) return;

    const search = async () => {
      setLoading(true);
      try {
        const data = await searchSoftwareVersion(searchTerm);
        setSoftware(data);
        setError("");
      } catch {
        setSoftware([]);
        setError("No results found.");
      }
      setLoading(false);
    };

    // This adds a timeout for if the user continues typing it doesn't trigger the search until they pause typing
    if(searchTerm) {
      const timer = setTimeout(search, 300);
      return () => clearTimeout(timer);
    } else {
      // Trigger immediately on first render or if the searchTerm is empty.
      search();
    }
  }, [searchTerm, error]);

  // Validation function
  const validateInput = (value: string) => {
  // Check for any invalid characters (not digit or period)
  if (/[^0-9.]/.test(value)) {
    setError("Only numbers and periods are allowed.");
    return;
  }

  // Allow only digits and periods
  const filteredValue = value;

  // Check for invalid formatting
  if (/\.{2,}/.test(filteredValue)) {
    setError("Invalid format: multiple periods in a row.");
    return;
  } else if (/^\./.test(filteredValue)) {
    setError("Invalid format: cannot start with a period.");
    return;
  }

  // All checks passed
  setError("");
  setSearchTerm(filteredValue);
};

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-[#6f30a6] mb-6">
          Software Version Finder
        </h1>
        <p className="text-black mb-8">
          Search and explore all available software versions. Start typing a version number below or leave it empty to see everything.
        </p>

        {/* Search Bar */}
        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="versionSearch" className="sr-only">Search Version</label>
          <input
            id="versionSearch"
            type="text"
            placeholder="Search by version (e.g. 12.34.56.78.90)"
            value={searchTerm}
            onChange={(e) => validateInput(e.target.value)}
            className={`flex-grow px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[#6f30a6]"
            } text-black placeholder-gray-400`}
          />
          {error && <span className="text-sm text-red-500">{error}</span>}
        </div>

        {/* Loading or Error */}
        {loading && <p className="text-[#6f30a6]">Loading...</p>}
        {!loading && !error && software.length === 0 && <p className="text-gray-500">No versions found.</p>}

        {/* Results */}
        <ul className="space-y-2">
          {software.map((item, idx) => (
            <li
              key={`${item.name}-${item.version}`}
              className="p-3 bg-white shadow rounded text-left flex justify-between items-center text-black"
            >
              <span className="font-medium text-[#6f30a6]">{item.name}</span>
              <span>{item.version}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
