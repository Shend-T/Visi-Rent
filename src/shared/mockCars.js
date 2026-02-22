import bmwImage from "./assets/bmw.jpg";
import golfImage from "./assets/golf.png";
import citroenImage from "./assets/citroen.jpg";

export const cars = [
  {
    id: 1,
    name: "BMW M5",
    brand: "BMW",
    category: "Llux",
    transmission: "Automatik",
    fuel: "Naftë",
    doors: 5,
    pricePerDay: 119,
    image: bmwImage,
    description: "Perfekt per nje nate njasht.",
  },
  {
    id: 2,
    name: "Golf 7",
    brand: "Volkswagen",
    category: "Familje",
    transmission: "Automatik",
    fuel: "Nafte",
    doors: 5,
    pricePerDay: 69,
    image: golfImage,
    description: "Zgjedhje perfekte per nje vikend me familjen.",
  },
  {
    id: 3,
    name: "Citroen",
    brand: "Citroen",
    category: "Familje",
    transmission: "Manual",
    fuel: "Benzin",
    doors: 5,
    pricePerDay: 89,
    image: citroenImage,
    description: "Makine perfekte per udhetime te shkurta.",
  },
];
