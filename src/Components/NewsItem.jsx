import React from 'react'

export default function NewsItem(props) {
  return (
    <div className="col-xl-3 col-lg-4 col-sm-6 mb-3">
      <div className="card h-100">

        <img src={props.pic } className="card-img-top" alt="..." />

        <div className="card-body">
          <h5 className="card-title">{props.title}</h5>

          <div className='source'>
          <p>{props.source}</p>
          <p>{new Date(props.date).toLocaleDateString()}</p>


          </div>

          <p className="card-text">{props.description}</p>
          <a href={props.url} target='_blank' className="btn btn-primary">
            Read Full Articles
          </a>
        </div>
      </div>
    </div>
  )
}
