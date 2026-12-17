# SensorHub – IoT Environmental Monitoring System

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-functional_prototype-success)
![ESP32](https://img.shields.io/badge/hardware-ESP32-red)
![MicroPython](https://img.shields.io/badge/firmware-MicroPython-yellow)
![Node.js](https://img.shields.io/badge/backend-Node.js-green)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green)
![React](https://img.shields.io/badge/frontend-React-blue)
![Docker](https://img.shields.io/badge/infrastructure-Docker-blue)

## Descripción

SensorHub es un sistema IoT Full Stack de monitorización ambiental que permite capturar, transmitir, almacenar y visualizar información procedente de sensores físicos.

El proyecto integra un microcontrolador ESP32 programado con MicroPython, una API REST desarrollada con Node.js y Express, una base de datos MongoDB ejecutada mediante Docker y una interfaz web construida con React.

El dispositivo obtiene mediciones ambientales de forma autónoma y las transmite al backend mediante Wi-Fi y peticiones HTTP.

La aplicación web recupera periódicamente las mediciones almacenadas y permite visualizar su evolución sin necesidad de recargar la página.

El proyecto fue desarrollado con fines educativos y como base para futuras aplicaciones de monitorización ambiental, domótica y agricultura inteligente.

## Vista previa

![SensorHub Dashboard](docs/dashboard.png)

## Funcionalidades

### Hardware y firmware

- Lectura de temperatura ambiental.
- Lectura de humedad relativa.
- Lectura de presión atmosférica.
- Lectura de luminosidad.
- Comunicación con sensores mediante I2C.
- Conexión inalámbrica mediante Wi-Fi.
- Envío automático de mediciones mediante HTTP POST.
- Intervalo de medición configurable.
- Gestión básica de errores de comunicación.
- Reintentos de conexión Wi-Fi.
- Funcionamiento autónomo del ESP32.

### Backend

- API REST desarrollada con Express.
- Gestión de dispositivos.
- Registro de mediciones ambientales.
- Consulta de mediciones por dispositivo.
- Persistencia de datos mediante MongoDB.
- Modelado de datos utilizando Mongoose.
- Separación de responsabilidades mediante modelos, servicios, controladores y routers.
- Configuración mediante variables de entorno.
- Configuración de CORS.

### Frontend

- Dashboard de monitorización ambiental.
- Visualización de las últimas mediciones.
- Cuatro tarjetas de indicadores ambientales.
- Gráfico histórico de temperatura.
- Actualización automática cada 10 segundos mediante polling.
- Visualización de las últimas 30 mediciones en el gráfico.
- Gestión básica de errores de comunicación.
- Componentes reutilizables.
- Diseño responsive.

## Arquitectura del sistema

```mermaid
flowchart TD
    A[BME280 - Temperatura, humedad y presión]
    B[BH1750 - Luminosidad]
    C[ESP32 - MicroPython]
    D[API REST - Node.js y Express]
    E[(MongoDB - Docker)]
    F[Dashboard - React]

    A -->|I2C| C
    B -->|I2C| C
    C -->|Wi-Fi / HTTP POST| D
    D -->|Mongoose| E
    E -->|Mediciones almacenadas| D
    F -->|HTTP GET| D
    D -->|JSON| F
```

El sistema está dividido en cuatro capas principales:

1. Hardware y firmware: adquisición de datos físicos.
2. Backend: recepción, procesamiento y distribución de datos.
3. Base de datos: almacenamiento persistente.
4. Frontend: visualización e interpretación de las mediciones.

## Tecnologías utilizadas

| Capa | Tecnología |
|---|---|
| Microcontrolador | ESP32 |
| Sensor ambiental | BME280 |
| Sensor de luminosidad | BH1750 |
| Firmware | MicroPython |
| Comunicación con sensores | I2C |
| Comunicación inalámbrica | Wi-Fi |
| Protocolo | HTTP |
| Formato de datos | JSON |
| Backend | Node.js |
| Framework backend | Express |
| ODM | Mongoose |
| Base de datos | MongoDB |
| Infraestructura | Docker |
| Frontend | React |
| Entorno de desarrollo | Vite |
| Gráficos | Recharts |
| Iconos | Lucide React |
| Estilos | CSS |
| Control de versiones | Git y GitHub |

## Componentes de hardware

| Componente | Función |
|---|---|
| ESP32 | Procesamiento, comunicación y ejecución del firmware. |
| BME280 | Medición de temperatura, humedad y presión atmosférica. |
| BH1750 | Medición de luminosidad ambiental. |
| Protoboard | Montaje del circuito electrónico. |
| Cables Dupont | Conexión entre los componentes. |
| Alimentación USB | Alimentación eléctrica del microcontrolador. |

## Configuración de los sensores

Ambos sensores utilizan el protocolo I2C y comparten el mismo bus de comunicación.

| Parámetro | Configuración |
|---|---|
| Bus I2C | 0 |
| SDA | GPIO 21 |
| SCL | GPIO 22 |
| Frecuencia | 100 kHz |
| Dirección BH1750 | 0x23 |
| Dirección BME280 | 0x76 |

### Variables ambientales

| Variable | Unidad |
|---|---|
| Temperatura | °C |
| Humedad relativa | % |
| Presión atmosférica | hPa |
| Luminosidad | lux |

## Estructura del proyecto

```text
SensorHub/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── firmware/
│   ├── drivers/
│   │   ├── bh1750.py
│   │   └── bme280.py
│   ├── config.example.py
│   ├── main.py
│   └── wifi.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MetricCard.jsx
│   │   │   └── TemperatureChart.jsx
│   │   ├── services/
│   │   │   └── measurement.service.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── dashboard.png
│
├── .gitignore
└── README.md
```

## Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js y npm.
- Docker.
- Python.
- MicroPython instalado en el ESP32.
- Herramienta mpremote.
- Microcontrolador ESP32.
- Sensores BME280 y BH1750.
- Conexión Wi-Fi.
- Git.

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/SensorHub.git
cd SensorHub
```

### 2. Configurar MongoDB

Descargar la imagen de MongoDB:

```bash
docker pull mongo:8.0
```

Crear un volumen persistente:

```bash
docker volume create sensorhub-data
```

Crear y ejecutar el contenedor:

```bash
docker run -d --name sensorhub-mongo -p 127.0.0.1:27017:27017 -v sensorhub-data:/data/db mongo:8.0
```

Si el contenedor ya existe:

```bash
docker start sensorhub-mongo
```

Esta configuración está destinada exclusivamente al desarrollo local.

### 3. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` utilizando `.env.example` como referencia.

Ejemplo:

```dotenv
PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/sensorhub
```

Iniciar el backend utilizando el script de desarrollo configurado en package.json:

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://localhost:4000
```

### 4. Registrar un dispositivo

Realizar una petición POST al endpoint de dispositivos:

```http
POST /api/devices
Content-Type: application/json
```

Ejemplo de body:

```json
{
    "name": "ESP-32-01",
    "location": "Habitación Norte",
    "active": true
}
```

Guardar el identificador `_id` generado por MongoDB.

Este identificador será utilizado para asociar las mediciones al dispositivo correspondiente.

### 5. Configurar el firmware

Dentro de la carpeta firmware, crear un archivo `config.py` utilizando `config.example.py` como referencia.

```python
WIFI_SSID = "YOUR_WIFI_NAME"
WIFI_PASSWORD = "YOUR_WIFI_PASSWORD"

API_URL = "http://YOUR_SERVER_IP:4000/api/measurements"

DEVICE_ID = "YOUR_DEVICE_ID"

MEASUREMENT_INTERVAL = 10
```

La dirección del servidor debe corresponder a la dirección IP local del ordenador que ejecuta el backend.

El ESP32 y el servidor deben disponer de conectividad entre sí.

Instalar mpremote:

```bash
pip install mpremote
```

Conectar el ESP32 mediante USB.

Desde la carpeta firmware, copiar los archivos al microcontrolador:

```bash
python -m mpremote connect COM3 fs cp -r drivers :/
python -m mpremote connect COM3 fs cp wifi.py :wifi.py
python -m mpremote connect COM3 fs cp config.py :config.py
python -m mpremote connect COM3 fs cp main.py :main.py
```

Sustituir COM3 por el puerto correspondiente al dispositivo.

El ESP32 debe disponer de MicroPython y del módulo requests compatible con el firmware instalado.

Una vez almacenado main.py en el microcontrolador, MicroPython lo ejecutará automáticamente durante el arranque normal.

### 6. Configurar el frontend

Desde la carpeta principal del proyecto:

```bash
cd frontend
npm install
```

Modificar el identificador del dispositivo en:

```text
src/services/measurement.service.js
```

También se puede modificar el nombre y la ubicación del dispositivo mostrados en App.jsx.

Iniciar el frontend:

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:5173
```

## API REST

### Dispositivos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/devices | Obtener dispositivos. |
| GET | /api/devices/:did | Obtener un dispositivo por ID. |
| POST | /api/devices | Registrar un dispositivo. |

### Mediciones

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /api/measurements | Registrar una medición. |
| GET | /api/measurements/device/:did | Obtener mediciones de un dispositivo. |

### Ejemplo de envío de mediciones

```http
POST /api/measurements
Content-Type: application/json
```

```json
{
    "deviceId": "YOUR_DEVICE_ID",
    "temperature": 19.66,
    "humidity": 68.7,
    "pressure": 1028.1,
    "luminosity": 290
}
```

### Ejemplo de respuesta

```json
{
    "_id": "MEASUREMENT_ID",
    "deviceId": "DEVICE_ID",
    "temperature": 19.66,
    "humidity": 68.7,
    "pressure": 1028.1,
    "luminosity": 290,
    "timestamp": "2026-12-14T11:48:27.000Z",
    "__v": 0
}
```

## Funcionamiento del sistema

1. El ESP32 inicia MicroPython y ejecuta main.py.
2. Se establece la conexión Wi-Fi.
3. Se inicializan los sensores mediante I2C.
4. Se obtienen las mediciones ambientales.
5. Los datos se convierten a JSON.
6. El ESP32 realiza una petición HTTP POST al backend.
7. Express recibe y procesa las mediciones.
8. Mongoose almacena los datos en MongoDB.
9. React consulta periódicamente la API REST.
10. El dashboard actualiza los indicadores y el gráfico histórico.

## Persistencia de datos

MongoDB utiliza dos colecciones principales:

- devices: información de los dispositivos registrados.
- measurements: mediciones ambientales asociadas a cada dispositivo.

Para consultar directamente la base de datos:

```bash
docker exec -it sensorhub-mongo mongosh
```

Seleccionar la base de datos:

```javascript
use sensorhub
```

Consultar las últimas cinco mediciones:

```javascript
db.measurements.find()
    .sort({ timestamp: -1 })
    .limit(5)
```

## Seguridad y configuración

Las credenciales privadas no forman parte del repositorio.

Los archivos de configuración sensibles están excluidos mediante .gitignore.

Los archivos de ejemplo permiten configurar el proyecto sin exponer información privada.

Esta versión está diseñada para funcionar en un entorno local de desarrollo. No dispone todavía de autenticación, cifrado HTTPS ni mecanismos de autorización para un despliegue público.

## Estado actual

**Versión: 1.0.0**

**Fecha de finalización: 14/12/2026**

SensorHub v1.0.0 constituye el primer prototipo funcional del sistema.

Se ha comprobado el funcionamiento de la adquisición de datos, la comunicación inalámbrica, el almacenamiento persistente y la visualización dinámica mediante una interfaz web.

## Limitaciones actuales

- Visualización de un único dispositivo.
- Configuración manual del identificador del dispositivo.
- Consulta del histórico completo en cada actualización.
- Gráfico histórico limitado a la temperatura.
- Ausencia de autenticación.
- Ausencia de alertas automáticas.
- Ausencia de detección de dispositivos desconectados.
- Infraestructura ejecutada localmente.
- Hardware montado sobre una protoboard.
- Sin almacenamiento local de mediciones durante interrupciones de comunicación.

## Roadmap

### Versión 1.0.0

- [x] Programación del ESP32.
- [x] Integración del sensor BME280.
- [x] Integración del sensor BH1750.
- [x] Comunicación I2C.
- [x] Conexión Wi-Fi.
- [x] Desarrollo de API REST.
- [x] Integración con MongoDB.
- [x] Persistencia mediante Docker.
- [x] Funcionamiento autónomo del firmware.
- [x] Desarrollo del dashboard React.
- [x] Actualización automática de mediciones.
- [x] Gráfico histórico de temperatura.

### Futuras versiones

- [ ] Optimización de consultas y paginación.
- [ ] Filtros por fecha y hora.
- [ ] Gráficos para todas las variables ambientales.
- [ ] Soporte para múltiples dispositivos.
- [ ] Estadísticas ambientales.
- [ ] Detección de dispositivos desconectados.
- [ ] Sistema de alertas y notificaciones.
- [ ] Autenticación y autorización.
- [ ] Incorporación de sensores de humedad del suelo.
- [ ] Alimentación mediante baterías.
- [ ] Integración con MQTT.
- [ ] Diseño de hardware permanente.
- [ ] Despliegue en un entorno de producción.

## Aplicaciones potenciales

La arquitectura de SensorHub permite desarrollar futuras soluciones relacionadas con:

- Monitorización ambiental doméstica.
- Agricultura inteligente.
- Monitorización de invernaderos.
- Domótica.
- Estaciones meteorológicas.
- Monitorización de almacenes.
- Sistemas de adquisición de datos.
- Automatización mediante sensores y actuadores.

## Autor

**Nahuel Barroso**

Proyecto personal de aprendizaje y desarrollo tecnológico.

Áreas de interés:

- Backend Development.
- Internet of Things (IoT).
- Embedded Systems.
- Software Architecture.
- Data Engineering.

## Agradecimientos

A las comunidades de código abierto de MicroPython, Node.js, Express, MongoDB, React y las bibliotecas utilizadas durante el desarrollo.

## Licencia

Pendiente de definición.

---

**SensorHub – Connecting the physical world with software.**


## V1.1 — Interactive Environmental Assistant (Hubby)

### New features

- Interactive SVG mascot that reacts to real environmental measurements.
- Dynamic facial expressions and CSS animations.
- Temperature-based reactions: heat, cold and comfortable conditions.
- Humidity-based reactions with animated water droplets.
- Sleep mode triggered by low luminosity.
- Dynamic background gradients combining temperature and luminosity.
- Tailwind CSS integration.
- Reusable utility functions for environmental states and colors.
- Improved visual contrast and readability.

All environmental reactions are driven by real measurements collected by the ESP32, BME280 and BH1750 sensors.

### Next steps

- Device disconnection detection.
- Configurable environmental thresholds.
- Smart alert system.
- Virtual room representation.