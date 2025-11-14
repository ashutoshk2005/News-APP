import React, { useEffect, useState } from 'react'
import NewsItem from '../Components/NewsItem';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function HomePage() {
    let [articles, setArticles] = useState([]);
    let [totalResults, settotalResults] = useState([]);

    let [searchParams] = useSearchParams()
    let [q, setQ] = useState("")
    let [language, setLanguage] = useState("")


 

    useEffect(() => {
        setQ(searchParams.get("q" ?? "All"))
        setLanguage(searchParams.get("language") ?? "")
    }, [searchParams])


    async function getApiData() {

        let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&apiKey=86957f768ea1494f855162e069fafd4f`)
        response = await response.json();
        console.log(response)
        if (response.status === "ok") {
            setArticles(response.articles)
            settotalResults(response.totalResults);
        }
    }
    //getApiData();

    useEffect(() => {
        getApiData()
    }, [q, language]) // Add


    return (
        <>
            <div className='conatiner-fluid mt-3'>
                <h3 className='background text-light text-center p-2'>{q} Article</h3>

                <div className='row'>
                    {
                        articles.map((item, index) => {
                            return <NewsItem key={index}
                                source={item.source.name}
                                author={item.author}
                                title={item.title}
                                description={item.description}
                                url={item.url}
                                pic={item.urlToImage}
                                date={item.publishedAt}
                            ></NewsItem>

                        })

                    }

                </div>
            </div>
        </>


    )
}
