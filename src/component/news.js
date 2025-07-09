import React, { Component } from "react";
import Newsitem from "./newsitem";
import PropTypes from 'prop-types'


export default class news extends Component {
    static defaultProps = {
      country: "us",
      pageSize: 20,
      category: "general"
    }
    static propTypes = {
      country: PropTypes.string,
      pageSize: PropTypes.number,
      category: PropTypes.string
    }
  constructor() {
    super();
    console.log("constructor from news");
    this.state = {
      articles : [],
      loading : false,
      page : 1
    };
  }

  async componentDidMount(){
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0a3984bbdfe448f6a58d871413d13ca5& page=1&pageSize=${this.props.pageSize}`;
    let data = await fetch(url)
    let parseddata = await data.json()
    this.setState({articles: parseddata.articles, totalResults: parseddata.totalResults})
  }

  handleprevious = async ()=>{
    console.log("previous clicked")
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0a3984bbdfe448f6a58d871413d13ca5&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
      let data = await fetch(url);
      let parseddata = await data.json();
      this.setState({
        page: this.state.page-1,
        articles: parseddata.articles
      });
  }
  
  handlenext = async ()=>{
    console.log("next clicked")
      if(this.state.page+1 <= Math.ceil(this.state.totalResults/this.props.pageSize)){
        let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&categor=${this.props.category}&apiKey=0a3984bbdfe448f6a58d871413d13ca5&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;
        let data = await fetch(url);
        let parseddata = await data.json();
        this.setState({
          page: this.state.page+1,
          articles: parseddata.articles
        });
      }
      
    

  }

  render() {
    return (
      <div className="container my-3">
        <h2 className="text-center">News - Top headlines</h2>
        <div className="row">
          {this.state.articles.map((element)=>{
            return <div className="col-md-4" key = {element.url}>
              <Newsitem
                title={element.title?element.title:""}
                description={element.description?element.description:""}
                imageurl={element.urlToImage}
                url={element.url}
              />
            </div>
          })}
        </div>
        <div className="d-flex justify-content-between">
          <button type="button" disabled={this.state.page<=1} className="btn btn-dark" onClick={this.handleprevious}>&#8592; Previous</button>
          <button type="button" disabled={this.state.page+1 > Math.ceil(this.state.totalResults/20)} className="btn btn-dark" onClick={this.handlenext}>Next &#8594;</button>
        </div>
      </div>
    );
  }
}
