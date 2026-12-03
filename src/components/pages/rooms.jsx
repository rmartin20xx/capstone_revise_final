import React from "react";
import useRoomTypes from "../Rooms/useRoomTypes";
import { Link } from "react-router-dom";
import "../Rooms/css/rooms.css";


const Rooms = () => {
  const { roomTypes, loading, error } = useRoomTypes();

  return (
    <div>
      <h1>Rooms Available</h1>
      {loading && <p role="status">Loading room types…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && !roomTypes.length && <p>No room types available.</p>}
      {roomTypes.map((roomType) => (
        <React.Fragment key={roomType.roomTypeId}>
          <div className="card">
            <div className="imagebox">
              <img src={roomType.imagePath} alt="Room" className="card-image" />
            </div>
            <div className="card-content">
              <h3 className="card-title">{roomType.roomType}</h3>
              <p className="card-description">{roomType.roomTypeDesc}</p>
              {roomType.price && typeof roomType.price === "number" ? (
                <p className="card-price">
                  ₱
                  {roomType.price.toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              ) : (
                <p className="card-price">Price not available</p>
              )}
              <p className="card-max-person">
                Capacity: {roomType.maxPerson} Person
              </p>
              <Link
                to={{
                  pathname: "/booking"}}
                className="btn-reserve"
              >
                Book Now
              </Link>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Rooms;
