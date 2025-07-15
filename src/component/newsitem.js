import React from "react";

const newsitem = (props) => {
    let {title,description,imageurl,url,days} = props
    return (<div className="my-3">
        <div className="card">
            <img src={!imageurl?"https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small_2x/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg":imageurl} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <p className="card-text"><small className="text-body-secondary">{days !== 1 ? days+" days ago" : days+" day ago"}</small></p>
                <a href={url} target="_blank" rel="noreferrer" className="btn btn-dark">See more</a>
            </div>
        </div>
    </div>
    )
}
export default newsitem;
