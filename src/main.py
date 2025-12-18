# pip install pyserial 

import serial

for n in range(10):
    output = f"trying port COM{n}-"
    try:
        ser = serial.Serial(f'COM{n}', 115200, timeout=5)
        output += "success"
        print(output)
        break
    except:
        output += "failed"
    print(output)

with open("microbit_log.csv", "w") as f:
    while True:
        line = ser.readline().decode().strip()
        print(line)
        f.write(line + "\n")
