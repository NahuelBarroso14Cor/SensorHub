import "./Mascot.css";
import { getMascotState } from "../../utils/getMascotState.js";

function Mascot({ measurement }) {

    const state = getMascotState(measurement);

    const states = {

        happy: {
            color: "#d1fae5",
            message: "¡Estoy muy cómodo!"
        },

        hot: {
            color: "#fecaca",
            message: "¡Hace demasiado calor!"
        },

        cold: {
            color: "#bfdbfe",
            message: "¡Me estoy congelando!"
        },

        humid: {
            color: "#bae6fd",
            message: "Hay demasiada humedad."
        },

        sleeping: {
            color: "#cbd5e1",
            message: "Zzz... Buenas noches."
        },

        offline: {
            color: "#d1d5db",
            message: "Esperando mediciones..."
        }

    };

    const currentState = states[state];
    const mouthExpressions = {
        happy: "M94 98 Q110 116 126 98",
        hot: "M94 108 Q110 92 126 108",
        cold: "M94 104 L102 99 L110 104 L118 99 L126 104",
        humid: "M94 108 Q110 92 126 108",
        sleeping: "M105 103 Q110 94 115 103 Q110 112 105 103",
        offline: "M98 103 H122"
    };

    return (
        <div className="flex flex-col items-center justify-center p-6">

            <svg
                viewBox="0 0 220 180"
                className={`w-48 h-auto mascot-${state}`}
                role="img"
                aria-label="Hubby, mascota de SensorHub"
            >

                {/* Antena */}
                <line
                    x1="110"
                    y1="42"
                    x2="110"
                    y2="19"
                    stroke="#64748b"
                    strokeWidth="5"
                    strokeLinecap="round"
                />

                <circle
                    cx="110"
                    cy="16"
                    r="7"
                    fill="#22c55e"
                />

                {/* Cabeza */}
                <rect
                    x="50"
                    y="42"
                    width="120"
                    height="90"
                    rx="25"
                    fill="#64748b"
                />

                {/* Pantalla */}
                <rect
                    x="59"
                    y="51"
                    width="102"
                    height="72"
                    rx="18"
                    fill={currentState.color}
                />

                {/* Oreja izquierda */}
                <rect
                    x="37"
                    y="70"
                    width="13"
                    height="32"
                    rx="6"
                    fill="#94a3b8"
                />

                {/* Oreja derecha */}
                <rect
                    x="170"
                    y="70"
                    width="13"
                    height="32"
                    rx="6"
                    fill="#94a3b8"
                />

                {/* Ojos */}
                {state === "sleeping" ? (

                    <path
                        d="M77 77 Q85 87 93 77 M127 77 Q135 87 143 77"
                        stroke="#1e293b"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                    />

                ) : state === "offline" ? (

                    <path
                        d="M79 72 L91 84 M91 72 L79 84
                        M129 72 L141 84 M141 72 L129 84"
                        stroke="#1e293b"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="none"
                    />

                ) : (

                    <>
                        <ellipse
                            cx="85"
                            cy="78"
                            rx="6"
                            ry="8"
                            fill="#1e293b"
                        />

                        <ellipse
                            cx="135"
                            cy="78"
                            rx="6"
                            ry="8"
                            fill="#1e293b"
                        />
                    </>

                )}

                {/* Boca */}
                <path
                    d={mouthExpressions[state]}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Cuerpo */}
                <rect
                    x="81"
                    y="134"
                    width="58"
                    height="22"
                    rx="9"
                    fill="#64748b"
                />

                {/* Indicador luminoso */}
                <circle
                    cx="110"
                    cy="145"
                    r="5"
                    fill="#22c55e"
                />

                {/* Gotas de sudor */}
                {(state === "hot" || state === "humid") && (

                    <g fill="#0ea5e9">

                        <path
                            d="M157 57 Q141 76 157 80 Q173 76 157 57"
                            className="mascot-sweat"
                        />

                        <path
                            d="M189 91 Q173 110 189 114 Q205 110 189 91"
                            className="mascot-sweat"
                            style={{ animationDelay: "0.5s" }}
                        />

                        <path
                            d="M28 65 Q16 82 28 86 Q40 82 28 65"
                            className="mascot-sweat"
                            style={{ animationDelay: "1s" }}
                        />

                    </g>

                )}

                {/* Animación de sueño */}
                {state === "sleeping" && (

                    <g fill="#818cf8" fontWeight="bold">

                        <text
                            x="175"
                            y="65"
                            fontSize="18"
                            className={`w-48 h-auto overflow-visible mascot-${state}`}
                        >
                            Z
                        </text>

                        <text
                            x="190"
                            y="48"
                            fontSize="22"
                            className={`w-48 h-auto overflow-visible mascot-${state}`}
                            style={{ animationDelay: "0.7s" }}
                        >
                            Z
                        </text>

                        <text
                            x="205"
                            y="30"
                            fontSize="26"
                            className={`w-48 h-auto overflow-visible mascot-${state}`}
                            style={{ animationDelay: "1.4s" }}
                        >
                            Z
                        </text>

                    </g>

                )}

            </svg>

            <div className="bg-white/90 rounded-xl px-5 py-3 text-center shadow-sm">
                <h2 className="text-xl font-bold text-slate-800">
                    Hubby
                </h2>

                <p className="text-sm font-medium text-slate-600 mt-1">
                    {currentState.message}
                </p>
            </div>

        </div>
    );
}

export default Mascot;