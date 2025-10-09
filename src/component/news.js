import React, { useEffect, useState } from "react";
import Newsitem from "./newsitem";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    document.title =
      props.category.charAt(0).toUpperCase() + props.category.slice(1) + " Headlines";
    const fetchInitialData = async () => {
      props.setprogress(10);
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=0a3984bbdfe448f6a58d871413d13ca5&page=1&pageSize=${props.pageSize}`;
      let data = await fetch(url);
      let parseddata = await data.json();
      setArticles(parseddata.articles);
      setTotalResults(parseddata.totalResults);
      setPage(1);
      props.setprogress(100);
    };
    fetchInitialData();
  }, [props.country, props.category, props.pageSize]);

  const fetchMoreData = async () => {
    props.setprogress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=${
      props.country
    }&category=${props.category}&apiKey=0a3984bbdfe448f6a58d871413d13ca5&page=${
      page + 1
    }&pageSize=${props.pageSize}`;
    let data = await fetch(url);
    let parseddata = await data.json();
    setArticles((prev) => prev.concat(parseddata.articles));
    setPage(page + 1);
    props.setprogress(100);
  };

  return (
    <div className="container my-3">
      <h2 className="text-center" style={{ marginTop: "70px" }}>
        Top {props.category.charAt(0).toUpperCase() + props.category.slice(1)}{" "}
        Headlines
      </h2>
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<h6>Loading...</h6>}
      >
        <div className="container">
          <div className="row">
            {articles.map((element, index) => (
              <div className="col-md-4" key={element.url || index}>
                <Newsitem
                  title={element.title ? element.title : ""}
                  description={element.description ? element.description : ""}
                  imageurl={element.urlToImage}
                  url={element.url}
                  days={Math.floor(
                    (new Date() - new Date(element.publishedAt)) /
                      (1000 * 60 * 60 * 24)
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

News.defaultProps = {
  country: "us",
  pageSize: 20,
  category: "general",
};
News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};
export default News;
