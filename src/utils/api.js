import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API /
  - create a function fetchCourses that fetches the courses from the API /
  - create a function fetchCategories that fetches the categories from the API /
  - create a function fetchDifficulties that fetches the difficulties from the API /
  - create a function fetchPrices that fetches the prices from the API /
*/

const API_URL = "http://localhost:5123/";

/*
  Parameters: 
   - ?category=
    - ?search=
    - ?sort=
    - ?price=
    - ?difficulty=
  */

export const fetchCourses = async (
  search,
  category,
  difficulty,
  price,
  sort
) => {
  let url = API_URL + "courses";

  if (search) {
    url += "?search=" + search;
  }

  if (category !== "all") {
    if (search) {
      url += "&category=" + category;
    } else {
      url += "?category=" + category;
    }
  }

  if (difficulty !== "all") {
    if (category !== "all" || search) {
      url += "&difficulty=" + difficulty;
    } else {
      url += "?difficulty=" + difficulty;
    }
  }

  if (price !== "all") {
    if (category !== "all" || difficulty !== "all" || search) {
      url += "&price=" + price;
    } else {
      url += "?price=" + price;
    }
  }

  if (sort !== "all") {
    if (
      category !== "all" ||
      difficulty !== "all" ||
      price !== "all" ||
      search
    ) {
      url += "&sort=" + sort;
    } else {
      url += "?sort=" + sort;
    }
  }

  const response = await axios.get(url);
  return response.data;
};

export const fetchCategories = async () => {
  const response = await axios.get(API_URL + "categories");
  return response.data;
};

export const fetchDifficulties = async () => {
  const response = await axios.get(API_URL + "difficulties");
  return response.data;
};

export const fetchPrices = async () => {
  const response = await axios.get(API_URL + "prices");
  return response.data;
};
