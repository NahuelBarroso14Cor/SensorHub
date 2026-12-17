

export function getEnvironmentColors(measurement) {

    if (!measurement) {
        return {
            temperatureColor: "#94a3b8",
            luminosityColor: "#e2e8f0" 
        };
    }

    const { temperature, luminosity } = measurement;

    let temperatureColor;
    let luminosityColor;

    if(temperature >= 30){
        temperatureColor = "#f87171";

    } else if (temperature < 15) {
        temperatureColor = "#60a5fa";
    } else {
        temperatureColor = "#86efac";
    }

    if (luminosity < 50){
        luminosityColor = "#172554";
    } else if (luminosity >= 500) {
        luminosityColor = "#fde047";
    } else {
        luminosityColor = "#e2e8f0";
    }

    return {
        temperatureColor,
        luminosityColor
    };
}