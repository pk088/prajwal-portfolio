import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import Home from "./Pages/Home";
import Projects from "./Pages/Projects";
import AboutMe from "./Pages/AboutMe";
import Contact from "./Pages/Contact";
import Navbar from "./Pages/Navbar";
import { Routes, Route } from "react-router-dom";
import P1img from "./Images/Project.png";
import ExpenseTracker1 from "./Images/Project Images/Expense-Tracker1.png";
import RecipeFinder1 from "./Images/Project Images/Recipe-Finder1.png";
import FashionFabulous from "./Images/Project Images/Fashion-Fabulous1.png";
import Bhoomi from "./Images/Project Images/Bhoomi.png";
import TicTacToe from "./Images/Project Images/Tic-Tac-Toe.png";
import Arcadia from "./Images/Project Images/Arcadia.png";
import Kitchly from "./Images/Project Images/Kitchly1.png";
import Dictionary from "./Images/Project Images/Dictionary.png";
import WeatherApp from "./Images/Project Images/Weather-App1.png";
function App() {
  const projectData = [
    {
      level: "basic",
      imgsrc: RecipeFinder1,
      title: "Recipe Finder",
      desc: "Find thousands of recipes you can make instantly with list of ingredients.",
      path: "https://pk088.github.io/recipe-finder/",
    },
    {
      level: "basic",
      imgsrc: FashionFabulous,
      title: "Fashion Fabulous",
      desc: "User Friendly e-commerce website for fashionable cloths with Men, Women and Kids category.",
      path: "https://pk088.github.io/fashion-fabulous/",
    },
    {
      level: "basic",
      imgsrc: Bhoomi,
      title: "Bhoomi",
      desc: "Browse property listings from owners across India, view each on a map and let our team handle the rest.",
      path: "https://pk088.github.io/real-estate-india/",
    },
    {
      level: "basic",
      imgsrc: Arcadia,
      title: "Arcadia",
      desc: "Arcadia is a browser games site with brain, memory and fun games that you can play without installing anything.",
      path: "https://pk088.github.io/Arcadia/",
    },
    { 
      level: "basic",
      imgsrc: Dictionary,
      title: "Dictionary Pro",
      desc: "It shows English word definitions and examples, audio pronunciation, recent search history.",
      path: "https://pk088.github.io/Dictionary/"
    },
    {
      level: "basic",
      imgsrc: Kitchly,
      title: "Kitchly",
      desc: "Users can discover recipes, browse by category and find meal ideas through a clean, simple interface.",
      path: "https://pk088.github.io/Kitchly/"
    },
    {
      level: "basic",
      imgsrc: TicTacToe,
      title: "Tic-Tac-Toe",
      desc: "Game is created using React Js with score card. Visuals and Sound effects inhances the joy of Game.",
      path: "https://pk088.github.io/tic-tac-toe/",
    },   
    {
      level: "basic",
      imgsrc: WeatherApp,
      title: "Weather App",
      desc: "Search any Place for weather related data with 5 day forecast.",
      path: "https://pk088.github.io/weather-app/",
    },
    {
      level: "basic",
      imgsrc: ExpenseTracker1,
      title: "Expense Tracker",
      desc: "This React-app enable users to track their expenses spent in a year.",
      path: "https://pk088.github.io/expense-tracker/",
    },
    {
      level: "basic",
      imgsrc: P1img,
      title: "Spotify Clone",
      desc: "Upcoming",
      path: "",
    },
    {
      level: "basic",
      imgsrc: P1img,
      title: "Realtime Chat App",
      desc: "Upcoming ",
      path: "",
    },
    
    {
      level: "basic",
      imgsrc: P1img,
      title: "Movie Watchlist",
      desc: "Upcoming Project",
      path: ""
    },
    
    // {
    //   level: "basic",
    //   imgsrc: P1img,
    //   title: "To-Do List",
    //   desc: "Upcoming Project",
    //   path: ""
    // },
    // {
    //   level: "basic",
    //   imgsrc: P1img,
    //   title: "Dynamic Clock with Greeting",
    //   desc: "Upcoming Project",
    //   path: ""
    // },
    // {
    //   level: "basic",
    //   imgsrc: P1img,
    //   title: "Background on Your Choice",
    //   desc: "Upcoming Project",
    //   path: ""
    // },
    // {
    //   level: "basic",
    //   imgsrc: P1img,
    //   title: "Simple Calculator",
    //   desc: "Upcoming Project",
    //   path: ""
    // },
  ];

  return (
    <>
      <Navbar />
      <Routes>
        {/* <Route path="/prajwal-portfolio"/> */}
        <Route index element={<Home />} />
        <Route path="/aboutMe" element={<AboutMe />} />
        <Route
          path="/projects"
          element={<Projects projectData={projectData} />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
