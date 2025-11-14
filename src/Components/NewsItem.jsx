import React from 'react'

export default function NewsItem(props) {
    return (
        <div className='col-xl-2 col-lg-3 col-sm-6'>
                   
            <div className="card">
                <img src={props.pic} className="card-img-top" alt={props.pic}></img>
                <div className="card-body">
                    <h5 className="card-title">{props.title}</h5>
                    <p className="card-text">{props.source}</p>
                    {/* <p className="card-text">{props.date}</p> */}
                    <p className="card-text">{new Date(props.date).toLocaleDateString()}</p>
                    <p className="card-text">{props.description}</p>
                    <a href={props.url} target='_blank' className="btn btn-primary w-100">Read Article</a>
                </div>
            </div>

        </div>
    )
}
