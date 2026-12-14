import network
import time

def connect_wifi(ssid, password):

    wlan = network.WLAN(network.STA_IF)

    wlan.active(True)

    if not wlan.isconnected():

        print("Conectando a Wi-Fi...")

        wlan.connect(ssid, password)

        for _ in range(20):

            if wlan.isconnected():
                break

            time.sleep(1)

    if not wlan.isconnected():
        raise RuntimeError("No se pudo conectar a Wi-Fi")

    print("Wi-Fi conectado correctamente")
    print("Dirección IP:", wlan.ifconfig()[0])

    return wlan