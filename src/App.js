import React, { useState } from "react";
import Navbar from "./component/navbar";
import News from "./component/news";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const [progress, setProgress] = useState(0);

  return (
    <>
      <Router>
        <Navbar />
        <LoadingBar height={1.5} color="#f11946" progress={progress} />
        <Routes>
          <Route
            path="/"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="general"
              />
            }
          />
          <Route
            path="/business"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="business"
              />
            }
          />
          <Route
            path="/entertainment"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="entertainment"
              />
            }
          />
          <Route
            path="/health"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="health"
              />
            }
          />
          <Route
            path="/science"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="science"
              />
            }
          />
          <Route
            path="/sports"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="sports"
              />
            }
          />
          <Route
            path="/technology"
            element={
              <News
                setprogress={setProgress}
                pageSize={14}
                country="us"
                category="technology"
              />
            }
          />
        </Routes>
      </Router>
    </>
  );
};

export default App;
