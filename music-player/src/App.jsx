
import React from "react";
import Music from "./components/Music.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

function App() {
  const songs = [
    {
      id: 1,
      name: "Ishaqzaade",
      image: "../public/ishaqzaade.jpg",
      audio: "../public/ishaqzaade.mp3",
    },
    {
      id: 2,
      name: "Tum Hi Ho",
      image: "../public/tumhiho.jpg",
      audio: "../public/tumhiho.mp3",
    },
    {
      id: 3,
      name: "Kesariya",
      image: "../public/kesariya.jpg",
      audio: "../public/kesaariya.mp3",
    },
   {
    id: 4,
    name: "Channa Mereya",
    image: "../public/channa mere ya.jpg",
    audio: "../public/ishaqzaade.mp3"
  },
  {
    id: 5,
    name: "Apna Bana Le",
    image: "../public/apna bana le.jpg",
    audio: "../public/tumhiho.mp3"
  },
  {
    id: 6,
    name: "Raataan Lambiyan",
    image: "../public/raataan lambiyan.jpg",
    audio: "../public/kesaariya.mp3"
  },
  {
    id: 7,
    name: "Hawayein",
    image: "../public/hawayein.jpg",
    audio: "../public/ishaqzaade.mp3"
  },
  {
    id: 8,
    name: "Tera Ban Jaunga",
    image: "../public/tera ban jaunga.jpg",
    audio: "../public/tumhiho.mp3"
  },
  {
    id: 9,
    name: "Phir bhi tumko chahunga",
    image: "../public/phir bhi tumko chahunga.jpg",
    audio: "../public/kesaariya.mp3"
  },
  {
    id: 10,
    name: "Agar Tum Saath Ho",
    image: "../public/agar tum sath ho.jpg",
    audio: "../public/ishaqzaade.mp3"
  }
];

  return (
    <div>
      <Header />

      <Music songs={songs} />

      <Footer />
    </div>
  );
}

export default App;
