import React from "react";
import useRoomTypes from "../Rooms/useRoomTypes";

export default function RoomDropdown({ onRoomSelect }) {
  const { roomTypes, loading, error } = useRoomTypes();

  return (
    <label className="form-label">
      Room type
      <select
        className="form-input"
        defaultValue=""
        disabled={!roomTypes.length}
        required
        onChange={(event) => {
          const room = roomTypes.find(
            (roomType) => String(roomType.roomTypeId) === event.target.value
          );
          onRoomSelect(room);
        }}
      >
        <option value="" disabled>Select a room type</option>
        {roomTypes.map((roomType) => (
          <option key={roomType.roomTypeId} value={roomType.roomTypeId}>
            {roomType.roomType} - ₱{roomType.price.toFixed(2)}
          </option>
        ))}
      </select>
      {loading && <span role="status">Loading room types…</span>}
      {error && <span role="alert">{error}</span>}
      {!loading && !error && !roomTypes.length && <span>No room types available.</span>}
    </label>
  );
}
