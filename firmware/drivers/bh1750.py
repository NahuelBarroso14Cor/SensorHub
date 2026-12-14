import time

class BH1750:
    POWER_ON = 0x01
    POWER_OFF = 0x00
    CONTINUOS_HIGH_RES = 0x10

    def __init__(self, i2c, address=0x23):
        self.i2c = i2c
        self.address = address
        self.power_on()
        self.set_mode()
        time.sleep_ms(200)

    def power_on(self):
        self.i2c.writeto(self.address, bytes([self.POWER_ON]))

    def power_off(self):
        self.i2c.writeto(self.address, bytes([self.POWER_OFF]))

    def set_mode(self):
        self.i2c.writeto(self.address, 
        bytes([self.CONTINUOS_HIGH_RES]))


    def read(self):
        data = self.i2c.readfrom(self.address, 2)
        raw_value = data[0] * 256 + data[1] 
        lux = raw_value / 1.2
        
        return round(lux, 2)