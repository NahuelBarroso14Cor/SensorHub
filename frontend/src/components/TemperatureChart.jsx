import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

function TemperatureChart({ measurements }) {

    const chartData = measurements
        .slice(0, 30)
        .reverse()
        .map(measurement => ({
            time: new Date(measurement.timestamp)
                .toLocaleTimeString("es-ES"),
            temperature: measurement.temperature
        }));

    return (
        <section className="chart-card">

            <h2>Histórico de temperatura</h2>
            <p>Últimas 30 mediciones</p>

            <ResponsiveContainer width="100%" height={300}>

                <LineChart data={chartData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="time" minTickGap={30} />

                    <YAxis
                        domain={["auto", "auto"]}
                        unit=" °C"
                    />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="temperature"
                        name="Temperatura"
                        unit=" °C"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={false}
                    />

                </LineChart>

            </ResponsiveContainer>

        </section>
    );
}

export default TemperatureChart;