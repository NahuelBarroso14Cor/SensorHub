from machine import Pin, I2C
from drivers.bme280 import BME280

i2c = I2C(0, scl=Pin(22), sda=Pin(21), freq=100000)

sensor = BME280(i2c=i2c, address=0x76)

temperature, pressure, humidity = sensor.read_compensated_data()

print("Temperatura:", round(temperature, 2), "°C")
print("Presión:", round(pressure / 100, 2), "hPa")
print("Humedad:", round(humidity, 2), "%")