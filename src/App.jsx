import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Profile from "./Profile";
import { Routes, Route } from "react-router-dom";
import Products from "./Products";
import User from "./User";
import { set } from "mongoose";

function App() {
  const [post, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [currentpage, setcurrentPage] = useState(1);
  const [postsPerPage, setPostPerPage] = useState(10);

 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPosts(data);
        setLoading(false);
      } catch (error) {
        console.log("error", error);
        setError(true);
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  if (error) {
    return <h2>Something went wrong....</h2>;
  }

  const lastPostIndex = currentpage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;

  const currentposts = post.slice(firstPostIndex, lastPostIndex);
  const totalPg = Math.ceil(post.length / postsPerPage);

  const paginate = (pageNumber) => {
    setcurrentPage(pageNumber);
  };

    
 

 
  return (
    <>
      {/* <Routes >
      <Route path='/' element={<Profile/>}/>
      <Route path='/products' element={<Products/>}/>
       <Route path='/user' element={<User/>}/>
      </Routes>  */}
      <h2>Posts:</h2>
      {error && <p>Something went wrong....</p>}
      {loading && <p>content loading. Please wait....</p>}
      <div>
        <ul>
          {currentposts.map((item) => (
            <li key={item.id}>
              {item.id}-{item.title}
            </li>
          ))}
        </ul>

        <div className="pagination">
          <button onClick={() => paginate(1)}>First</button>
          <button
            disabled={currentpage == 1}
            onClick={() => paginate(currentpage - 1)}
          >
            Prev
          </button>
          {new Array(totalPg).fill(0).map((item, index) => (
            <button key={index} onClick={() => paginate(index + 1)}>
              {index + 1}
            </button>
          ))}
          <button
            disabled={currentpage == totalPg}
            onClick={() => paginate(currentpage + 1)}
          >
            Next
          </button>
          <button onClick={() => paginate(totalPg)}>Last</button>
        </div>
      </div> 

    
    </>
  );
}

export default App;


