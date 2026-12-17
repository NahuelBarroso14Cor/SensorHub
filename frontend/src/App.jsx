import { useState, useEffect } from "react";
import Mascot from "./components/Mascot/Mascot.jsx";
import { getEnvironmentColors } from "./utils/getEnvironmentColors.js";


import {
    Thermometer,
    Droplets,
    Gauge,
    Sun,
    Cpu
} from "lucide-react";

import { getMeasurements } from "./services/measurement.service.js";

import MetricCard from "./components/MetricCard.jsx";
import TemperatureChart from "./components/TemperatureChart.jsx";

import "./App.css";

function App() {

    const [measurements, setMeasurements] = useState([]);
    const [error, setError] = useState(null);

    const measurement = measurements[0] ?? null;

    const { temperatureColor, luminosityColor } = getEnvironmentColors(measurement);


    useEffect(() => {

        let active = true;
        let loading = false;

        const loadMeasurements = async () => {

            if (loading) return;

            loading = true;

            try {

                const data = await getMeasurements();

                if (active) {
                    setMeasurements(data);
                    setError(null);
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            } finally {

                loading = false;

            }
        };

        loadMeasurements();

        const interval = setInterval(
            loadMeasurements,
            10000
        );

        return () => {
            active = false;
            clearInterval(interval);
        };

    }, []);

    return (
        <main className="dashboard">

            <header className="dashboard-header">

                <div>
                    <h1>SensorHub</h1>
                    <p>Sistema de monitorización ambiental</p>
                </div>

                <Cpu size={36} />

            </header>

            <section 
                className="my-6 rounded-2xl shadow-sm overflow-hidden"
                style = { { background: `linear-gradient(
                            135deg,
                            ${temperatureColor},
                            ${luminosityColor}
                )`}}
            >
                <Mascot measurement={measurement}/>
            </section>

            <section className="device-info">

                <div>
                    <h2>ESP-32-01</h2>
                    <p>Habitación Norte</p>
                </div>

                <span className={`status ${error ? "offline" : ""}`}>
                    {error
                        ? "Error de conexión"
                        : measurement
                            ? "Datos recibidos"
                            : "Esperando datos"}
                </span>

            </section>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {measurement ? (

                <>

                    <section className="metrics-grid">

                        <MetricCard
                            title="Temperatura"
                            value={measurement.temperature}
                            unit="°C"
                            icon={<Thermometer />}
                            color="#ea580c"
                        />

                        <MetricCard
                            title="Humedad"
                            value={measurement.humidity}
                            unit="%"
                            icon={<Droplets />}
                            color="#2563eb"
                        />

                        <MetricCard
                            title="Presión"
                            value={measurement.pressure}
                            unit="hPa"
                            icon={<Gauge />}
                            color="#7c3aed"
                        />

                        <MetricCard
                            title="Luminosidad"
                            value={measurement.luminosity}
                            unit="lux"
                            icon={<Sun />}
                            color="#ca8a04"
                        />

                    </section>

                    <TemperatureChart
                        measurements={measurements}
                    />

                    <footer className="dashboard-footer">

                        <p>
                            Última medición:{" "}
                            {new Date(measurement.timestamp)
                                .toLocaleString("es-ES")}
                        </p>

                        <p>
                            Consulta automática cada 10 segundos
                        </p>

                    </footer>

                </>

            ) : (

                !error && <p>Esperando mediciones...</p>

            )}

        </main>
    );
}

export default App;