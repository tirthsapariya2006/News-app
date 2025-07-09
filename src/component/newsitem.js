import React, { Component } from "react";
import PropTypes from "prop-types";

export default class newsitem extends Component {
  static propTypes = {
    prop: PropTypes
  };

  render() {
    let {title,description,imageurl,url} = this.props
    return (<div className="my-3">
        <div className="card">
            <img src={!imageurl?"https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small_2x/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg":imageurl} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <a href={url} target="_blank" rel="noreferrer" className="btn btn-dark">See more</a>
            </div>
        </div>
    </div>
    )
  }
}
