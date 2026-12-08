import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "1-slider-1.png",
  "10k-o-ohm-ntc-thermistor-for-arduino-raspberry-pi-robotics-temperature-sensors-rm1161-by-robomart-a14682-300x300.jpg",
  "1170.png",
  "2-axis-pan-tilt-camera-mount-for-camera-sensors-for-arduino-raspberry-pi-robotics-servo-motors-for-arduino-rm0039-by-robomart-a17082-300x300.jpg",
  "536-1.png",
  "536-2.png",
  "74ls00-quad-2-input-nand-gate-cd40-series-ic-list-rm0001-by-robomart-a16989-300x300 (1).jpg",
  "74ls00-quad-2-input-nand-gate-cd40-series-ic-list-rm0001-by-robomart-a16989-300x300.jpg",
  "74ls02-quad-2-input-nor-gate-74ls-series-ic-rm0004-by-robomart-a16995-300x300.jpg",
  "8-keys-input-keypad-for-arduino-raspberry-pi-robotics-robot-converters-rm0036-by-robomart-82-300x300.jpg",
  "Capacitor.jpg",
  "Inductor.png",
  "LEDs-and-Indicators.png",
  "Magnet.png",
  "Microcontroller-Ics.png",
  "Mosfet.png",
  "Potentiometer-3.png",
  "RM000003-300x300.jpg",
  "RM000006-300x300.jpg",
  "RM000010-300x300.jpg",
  "RM000012-300x300.jpg",
  "RM000017-300x300.jpg",
  "RM000020-300x300.jpg",
  "RM000022-DTMF-300x300.png",
  "RM000031-300x300.jpg",
  "RM000040-300x300.jpg",
  "RM000544-2c-300x300.jpg",
  "RM002723-300x300.jpg",
  "RM003533-300x300.jpg.webp",
  "RM017522-300x300.jpg",
  "RM018087-300x300.png",
  "RM018286-1.jpg",
  "RM018286-2.jpg",
  "RM018286-3.jpg",
  "RM018286-4.jpg",
  "RM018286.jpg",
  "RM018288.1.png.webp",
  "RM018288.png.webp",
  "RM018305.png.webp",
  "RM018306.1-1-300x300.jpg.webp",
  "RM018307-1-300x300.jpg.webp",
  "RM018308-300x300.jpg.webp",
  "RM018309-300x300.png.webp",
  "Robot-Kits-and-Parts.png",
  "SCRThyristor.png",
  "Semiconductor-ICs.png",
  "Solenoids-and-Electromagnets.png",
  "Transistor.png",
  "Triac.png",
  "about.html",
  "atmega-16-project-board-without-controller-v-1-0-avr-rm0021-by-robomart-a17625-300x300.jpg",
  "avr-usb-programmer-usbasp-for-arduino-raspberry-pi-robotics-robot-usb-programmers-rm0008-by-robomart-54-300x300.jpg",
  "bootstrap.bundle.min.js",
  "bootstrap.css",
  "bread-board-zero-pcb.jpg",
  "capacitor.png",
  "contact.html",
  "crystal-oscillator.jpg",
  "dc-motor.png",
  "digital-usb-mobile-power-charging-current-voltage-tester-meter-mini-usb-charger-doctor-voltmeter-ammeter-arduino-accessories-rm0035-by-robomart-81-300x300.jpg",
  "diode-1.jpg",
  "dm002-left-banner.jpg",
  "dual-h-bridge-power-transistor-motor-arduino-board-for-arduino-raspberry-pi-robotics-motor-driver-controller-boards-rm0032-by-robomart-78-300x300.jpg",
  "electronic-components.html",
  "electronic-switch.jpg",
  "fuse-holder.jpg",
  "heat-sink.jpg",
  "home-magnets.jpg",
  "home-sensor.jpg",
  "igbt.jpg",
  "index.html",
  "l298-motor-driver-arduino-board-for-arduino-raspberry-pi-robotics-motor-driver-controller-boards-rm0024-by-robomart-70-300x300.jpg",
  "patment-icon.png",
  "pir-motion-detection-sensor-hc-sr501-for-arduino-raspberry-pi-robotics-ir-and-pir-sensors-rm0102-by-robomart-149-300x300.jpg",
  "resistor-alternate.png",
  "resistor.png",
  "rm002725-300x300.jpg",
  "rm002733a-300x300.jpg",
  "rm002738-300x300.jpg",
  "rm010009-300x300.jpeg",
  "robo-header.png",
  "robotkit.html",
  "style.css",
  "track-your-order.html",
  "tyre-for-bo-motor-imechanzo-and-square-shaft-hole-for-arduino-raspberry-pi-robotics-robot-tyres-and-wheel-rm1311-by-robomart-a15105-300x300.jpg",
  "xbee-usb-explorer-300x300.jpg"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
