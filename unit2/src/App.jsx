import React from "react";
import "./App.css";

import Post from "./components/Post";

import image1 from "./images/img1.jpg.jpg";
import image2 from "./images/img2.jpg.jpg";
import image3 from "./images/img3.jpg.jpg";

const App = () => {
  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>

      <Post image={image1} name="priya" />
      <Post image={image2} name="chinni" />
      <Post image={image3} name="potty" />
    </div>
  );
};

export default App;