function MetricCard({ title, value, unit, icon, color }) {

    return (
        <article className="metric-card">

            <div className="metric-header">
                <span style={{ color: color }}>
                    {icon}
                </span>

                <span>{title}</span>
            </div>

            <div className="metric-value">
                {value}
                <span className="metric-unit">{unit}</span>
            </div>

        </article>
    );
}

export default MetricCard;