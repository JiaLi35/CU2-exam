import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file /
*/
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices /
  - use useState to store the data for the category, difficulty, price, search, and sort /
  */
  // data from the database
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [prices, setPrices] = useState([]);

  // the filtering / sorting / searching values
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [price, setPrice] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("all");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function /
  - use useEffect to fetch the data for the categories using the fetchCategories function /
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function /
  - use useEffect to fetch the data for the prices using the fetchPrices function /
  */

  useEffect(() => {
    // fetch courses
    fetchCourses(search, category, difficulty, price, sort).then((data) => {
      setCourses(data);
    });
  }, [search, category, difficulty, price, sort]);

  useEffect(() => {
    // fetch categories
    fetchCategories().then((data) => {
      setCategories(data);
    });
    // fetch difficulties
    fetchDifficulties().then((data) => {
      setDifficulties(data);
    });
    // fetch prices
    fetchPrices().then((data) => {
      setPrices(data);
    });
  }, []);

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title /
      - Add a selector for filtering by category /
      - Add a selector for filtering by difficulty /
      - Add a selector for filtering by price /
      - Add a selector for sorting /
      */}
      <div className="filters">
        {/* search input */}
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        {/* category select */}
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
          }}
        >
          <option value={"all"}>All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {/* difficulty select */}
        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value);
          }}
        >
          <option value={"all"}>All Difficulties</option>
          {difficulties.map((dif) => (
            <option key={dif} value={dif}>
              {dif}
            </option>
          ))}
        </select>
        {/* price select */}
        <select
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
          }}
        >
          <option value={"all"}>All Prices</option>
          {prices.map((pri) => (
            <option key={pri} value={pri}>
              {pri}
            </option>
          ))}
        </select>
        {/* sort select */}
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
          }}
        >
          <option value={"all"}>No Sorting</option>
          <option value={"title"}>Sort By Title</option>
          <option value={"difficulty"}>Sort By Difficulty</option>
        </select>
      </div>
      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop /
        - 2 columns in a row for tablet / 
        - 1 column in a row for mobile /
      - For each course, display the following information in the card:
        - Course category /
        - Course title /
        - Course difficulty /
        - Course price /
      - If no courses are found, display a message saying "No courses found" /
      */}
      {courses.length === 0 ? (
        <div>
          <p>No courses found</p>
        </div>
      ) : (
        <div className="card-container">
          {courses.map((course, index) => (
            <div className="card" key={index}>
              <p className="card-category">{course.category}</p>
              <h6 className="card-title">{course.title}</h6>
              <div className="box">
                <p className="card-difficulty">
                  Difficulty: {course.difficulty}
                </p>
                <p className="card-price">Price: {course.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
