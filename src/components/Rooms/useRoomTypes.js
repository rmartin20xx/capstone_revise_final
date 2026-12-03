import { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../../api";

export default function useRoomTypes() {
  const [roomTypes, setRoomTypes] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRoomTypes() {
      try {
        const response = await axios.get(apiUrl("fetch_room.php"), {
          signal: controller.signal,
        });
        if (controller.signal.aborted) {
          return;
        }
        const rooms = response.data === "No room types found." ? [] : response.data;
        if (!Array.isArray(rooms)) {
          throw new Error("Invalid room catalog response");
        }
        setRoomTypes(rooms);
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load rooms. Please try again later.");
        }
      }
    }

    loadRoomTypes();
    return () => controller.abort();
  }, []);

  return { roomTypes: roomTypes || [], loading: roomTypes === null && !error, error };
}
