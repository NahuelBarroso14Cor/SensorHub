const API_URL = "http://localhost:4000/api/measurements";

const DEVICE_ID = "6b1c786eefbf7157cef91d92";

export const getMeasurements = async () => {

    const response = await fetch(
        `${API_URL}/device/${DEVICE_ID}`
    );

    if (!response.ok) {
        throw new Error("Error al obtener las mediciones");
    }

    return await response.json();
};