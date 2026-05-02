import audiImage from "./assets/audi.png";
import bmwImage from "./assets/bmw.jpg";

import bydImage from "./assets/byd.png";

import fordImage from "./assets/ford.jpg";

import golf8Image from "./assets/golf-8.jpg";
import golfZiImage from "./assets/golf-zi.jpg";
import golfKaltertImage from "./assets/golf-kaltert.png";
import golfBardhImage from "./assets/golf-bardh.png";

import skodaImage from "./assets/skoda2.png";

import caddyImage from "./assets/caddy.png";

import citroenImage from "./assets/citroen.png";

export const cars = [
  {
    id: 1,
    name: "Audi Q5 50 TDI Quattro S-line",
    year: 2018,
    brand: "Audi",
    category: "Llux",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: audiImage,
    description:
      "Një SUV luksoze që kombinon performancë të fuqishme, komoditet maksimal dhe teknologji moderne. Me motor të fuqishëm dizell dhe sistemin quattro AWD, kjo veturë ofron stabilitet dhe siguri në cdo rrugë. I pajisur me interior premium, navigacion, klimë dhe asistentë të avancuar të vozitjes. Audi Q5 është zgjedhja ideale për udhëtime biznesi, familjare apo edhe per qejfi.",
  },
  {
    id: 2,
    name: "BMW 535 F10 Face-Lift X-Drive",
    brand: "BMW",
    year: 2014,
    category: "Llux",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: bmwImage,
    description:
      "Një sedan luksoz ideal për rent a car në Prishtinë dhe Kosovë, që kombinon performancë të fuqishme, rehati të lartë dhe teknologji moderne. Me motor dizell dhe sistemin X-Drive AWD, kjo veturë ofron stabilitet maksimal në çdo rrugë. E përshtatshme për udhëtime biznesi apo përdorim ditor me qira.",
  },
  {
    id: 3,
    name: "VolksWagen Golf 7",
    brand: "VolksWagen",
    year: 2016,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: golfZiImage,
    description:
      "Një veturë ekonomike shumë e kërkuar për rent a car në Kosovë, ideale për përdorim ditor dhe udhëtime në qytet. Me motor dizell dhe transmision automatik, Golf 7 ofron konsum të ulët dhe vozitje të rehatshme. Zgjedhje perfekte për klientët që kërkojnë makinë me qira të lirë dhe praktike.",
  },
  {
    id: 4,
    name: "VolksWagen Golf 7",
    brand: "VolksWagen",
    year: 2016,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: golfKaltertImage,
    description:
      "Një veturë ekonomike shumë e kërkuar për rent a car në Kosovë, ideale për përdorim ditor dhe udhëtime në qytet. Me motor dizell dhe transmision automatik, Golf 7 ofron konsum të ulët dhe vozitje të rehatshme. Zgjedhje perfekte për klientët që kërkojnë makinë me qira të lirë dhe praktike.",
  },
  {
    id: 5,
    name: "VolksWagen Golf 7",
    brand: "VolksWagen",
    year: 2016,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: golfBardhImage,
    description:
      "Një veturë ekonomike shumë e kërkuar për rent a car në Kosovë, ideale për përdorim ditor dhe udhëtime në qytet. Me motor dizell dhe transmision automatik, Golf 7 ofron konsum të ulët dhe vozitje të rehatshme. Zgjedhje perfekte për klientët që kërkojnë makinë me qira të lirë dhe praktike.",
  },
  {
    id: 6,
    name: "Citroen C4",
    brand: "Citroen",
    year: 2016,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: citroenImage,
    description:
      "Një veturë praktike dhe ekonomike që ofron rehati dhe efikasitet në vozitje. Me motor dizell dhe transmision automatik, Citroen C4 siguron konsum të ulët dhe vozitje të butë. I pajisur me interior të rehatshëm dhe sisteme bazike sigurie, është ideal për përdorim ditor dhe udhëtime familjare.",
  },
  {
    id: 7,
    name: "VolksWagen Golf 8",
    brand: "Volkswagen",
    year: 2022,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: golf8Image,
    description:
      "Një model modern dhe ekonomik që kombinon teknologji të avancuar dhe komoditet të lartë. Me motor dizell dhe transmision automatik, Golf 8 ofron performancë të mirë dhe konsum të optimizuar. I pajisur me interior digjital, navigacion dhe asistenca moderne, është zgjedhje ideale për vozitje moderne dhe të sigurt.",
  },
  {
    id: 8,
    name: "BYD Seagull",
    brand: "Build Your Dreams",
    year: 2025,
    category: "Elektrik",
    transmission: "Automatik",
    fuel: "Elektrik",
    seats: 4,
    image: bydImage,
    description:
      "Një veturë elektrike moderne për rent a car në Prishtinë, ideale për qytet dhe kursim maksimal. Me motor elektrik, ofron vozitje të qetë pa shpenzime karburanti. Zgjedhje perfekte për klientët që kërkojnë makinë me qira ekologjike dhe teknologji të avancuar.",
  },
  {
    id: 9,
    name: "Škoda Scala",
    brand: "Škoda",
    year: 2020,
    category: "Ekonomik",
    transmission: "Automatik",
    fuel: "Naftë",
    seats: 5,
    image: skodaImage,
    description:
      "Një veturë ekonomike dhe e besueshme që ofron komoditet dhe performancë të mirë. Me motor dizell dhe transmision automatik, Škoda Scala siguron konsum të ulët dhe vozitje të qëndrueshme. I pajisur me interior të rehatshëm dhe teknologji praktike, është ideal për përdorim të përditshëm dhe udhëtime familjare.",
  },
  {
    id: 10,
    name: "FORD Focus",
    brand: "FORD",
    year: 2023,
    category: "Ekonomik",
    transmission: "Automatik 1.0",
    fuel: "Benzin",
    seats: 5,
    image: fordImage,
    description:
      "Një veturë moderne dhe ekonomike që kombinon efikasitet, stil dhe teknologji. Me motor benzinë 1.0 dhe transmision automatik, Ford Focus ofron konsum të ulët dhe vozitje dinamike. I pajisur me interior komod dhe sisteme moderne asistence, është zgjedhje ideale për qytet dhe udhëtime të gjata.",
  },
  {
    id: 11,
    name: "VolksWagen CADDY",
    brand: "Volkswagen",
    year: 2010,
    category: "Pikap",
    transmission: "Manual 1.6",
    fuel: "Dizell",
    seats: 2,
    image: caddyImage,
    description:
      "Një veturë praktike dhe e fuqishme për punë dhe transport. Me motor dizell 1.6 dhe transmision manual, Volkswagen Caddy ofron qëndrueshmëri dhe kapacitet të lartë ngarkese. I përshtatshëm për përdorim biznesi dhe transport ditor, është zgjedhje ideale për nevoja profesionale.",
  },
];
