const setup = {
  brand: "Aula",
  pollingRate: 1000,
  isWireless: true,
  "active resolution": "1600x1080",
  "favorite maps": ["Mirage", "Inferno", "Nuke"],
  "custom offsets": { x: -2, y: -2, z: -2 }
} 



const gear = {
  dpi: 800,
  ready: true,
  "mouse model": "Ajazz AJ139 V2 MC",
  "refresh rate": 144
}

console.log(gear.dpi)
console.log(gear.ready)
console.log(gear["mouse model"])
console.log(gear["refresh rate"])
console.log(gear)