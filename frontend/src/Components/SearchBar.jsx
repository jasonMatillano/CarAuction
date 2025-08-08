/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";

function SearchBar({ vehicles, setFilteredVehicles }) {
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        // Filter vehicles based on search query
        const filtered = vehicles.filter(vehicle =>
            vehicle.vehicle_id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vehicle.year?.toString().includes(searchQuery) ||
            vehicle.make?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vehicle.model?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vehicle.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vehicle.color?.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredVehicles(filtered);
    }, [searchQuery, vehicles, setFilteredVehicles]);

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <div className="HomePageSearchContainer">
            <input
                type="text"
                placeholder="Search by ID, Year, Make, Model, or Color"
                value={searchQuery}
                onChange={handleSearch}
                className="SearchInput"
            />
        </div>
    );
}

export default SearchBar;