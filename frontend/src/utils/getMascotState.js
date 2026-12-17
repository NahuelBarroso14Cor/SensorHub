export function getMascotState(measurement) {

    if (!measurement) {
        return "offline";
    }

    const {
        temperature,
        humidity,
        luminosity
    } = measurement;

    if (temperature >= 30) {
        return "hot";
    }

    if (temperature < 15) {
        return "cold";
    }

    if (humidity > 75) {
        return "humid";
    }

    if (luminosity < 50) {
        return "sleeping";
    }

    return "happy";
}