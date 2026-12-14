from machine import Pin, I2C
from drivers.bh1750 import BH1750
from drivers.bme280 import BME280
from wifi import connect_wifi
import time
import json
import requests
from config import (
    WIFI_SSID,
    WIFI_PASSWORD,
    API_URL,
    DEVICE_ID,
    MEASUREMENT_INTERVAL
)

# Configuración de red
wlan = None


# Configuración del bus I2C
i2c = I2C(0, scl=Pin(22), sda=Pin(21), freq=100000)

# Inicialización de los sensores
light_sensor = BH1750(i2c)
environment_sensor = BME280(i2c=i2c, address=0x76)

while True:

    response = None

    try:
        # Comprobar conexión Wi-Fi
        if wlan is None or not wlan.isconnected():
            wlan = connect_wifi(WIFI_SSID, WIFI_PASSWORD)

        luminosity = light_sensor.read()

        temperature, pressure, humidity = (
            environment_sensor.read_compensated_data()
        )

        measurement = {
            "deviceId": DEVICE_ID,
            "luminosity": round(luminosity, 2),
            "temperature": round(temperature, 2),
            "humidity": round(humidity, 2),
            "pressure": round(pressure / 100, 2)
        }

        payload = json.dumps(measurement)

        response = requests.post(
            API_URL,
            data=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )

        if response.status_code == 201:
            print("Medición almacenada correctamente")
        else:
            print("Error HTTP:", response.status_code)

        print("Respuesta:", response.text)

    except Exception as error:

        print("Error durante la medición:", error)

    finally:

        if response is not None:
            response.close()

    time.sleep(MEASUREMENT_INTERVAL)