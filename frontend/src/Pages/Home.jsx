import { useState, useEffect } from "react";
import axios from "axios";
import "./Styles/Pages.css";

// Importing Components
import Nav from "../Components/Nav";
import VehicleList from "../Components/VehicleList.jsx";
import Chatbot from "../Components/Chatbot";

function Home() {
    const [vehicles, setVehicles] = useState([]);
    const [filteredVehicles, setFilteredVehicles] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        axios.get("https://dot-auction-bk-end.onrender.com/")
            .then(response => {
                setVehicles(response.data);
                setFilteredVehicles(response.data); // Initialize filteredVehicles with all vehicles
            })
            .catch(error => console.error(error));
    }, []);

    useEffect(() => {
        if (filteredVehicles.length === 0) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % filteredVehicles.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [filteredVehicles]);

    return (
        <div className="PageMainContainer">
           <Nav vehicles={vehicles} setFilteredVehicles={setFilteredVehicles} />

            <div className="HomePageMainimageCentralContainer">
                <div className="HomaPageMainImageLeftContainer">
                    <h1 className="backLotLeftHeaderH1">BACK LOT MOTORS</h1>
                    <h3 className="backLotLeftHeaderH3">Inventory Management System</h3>
                </div>
                <div className="HomaPageMainImageRightContainer">
                    {filteredVehicles.length > 0 && (
                        <>
                            <h4 className="imageLoopVehiclesInfo">{filteredVehicles[currentImageIndex].year} - {filteredVehicles[currentImageIndex].make} {filteredVehicles[currentImageIndex].model}</h4>
                            <img
                                src={filteredVehicles[currentImageIndex].image_url}
                                alt="Vehicle"
                                className="ImageLoopContainer"
                            />
                        </>
                    )}
                </div>
            </div>

            <div className="HomePageAllVehicleHeaderContainer">
                <h2 className="HomePageListHeader">All Vehicles</h2>
            </div>

            <div className="VehiclesListContainerOnHomePage">
                <VehicleList vehicles={filteredVehicles} />
            </div>

            <Chatbot />
        </div>
    );
}

export default Home;