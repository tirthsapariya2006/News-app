import React, { Component } from "react";
import Navbar from "./component/navbar";
import News from "./component/news";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

export default class App extends Component {
  render() {
    return (
      <>
        <Router>
          <Navbar />
          <Routes>
            <Route           
              path="/"
              element={<News pageSize={20} country="us" category="general" />}
            />
            <Route
              path="/business"
              element={<News pageSize={20} country="us" category="business" />}
            />
            <Route
              path="/entertainment"
              element={<News pageSize={20} country="us" category="entertainment" />}
            />
            <Route
              path="/health"
              element={<News pageSize={20} country="us" category="health" />}
            />
            <Route
              path="/science"
              element={<News pageSize={20} country="us" category="science" />}
            />
            <Route
              path="/sports"
              element={<News pageSize={20} country="us" category="sports" />}
            />
            <Route
              path="/technology"
              element={<News pageSize={20} country="us" category="technology" />}
            />
          </Routes>
        </Router>
      </>
    );
  }
}
