import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component'
import NewsItem from '../Components/NewsItem'

export default function HomePage() {
  const [page, setPage] = useState(1)
  const [articles, setArticles] = useState([])
  const [totalResult, setTotalResult] = useState(0)
  const [q, setQ] = useState('All')
  const [language, setLanguage] = useState('hi')

  const [searchParams] = useSearchParams()

  const getQuery = () => (q === 'All' ? 'india' : q)

  async function getAPIData(q, language) {
    const query = q === 'All' ? 'india' : q
    const url = `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&language=${language}&page=1&pageSize=24&apiKey=4a7997b09c3040d2b63a1cde37a7c9d5`

    const response = await fetch(url)
    const data = await response.json()

    if (data.status === 'ok') {
      setArticles(data.articles)
      setTotalResult(data.totalResults)
      setPage(1)
    }
  }

  const fetchData = async () => {
    const nextPage = page + 1
    setPage(nextPage)

    const query = getQuery()
    const url = `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&language=${language}&page=${nextPage}&pageSize=24&apiKey=4a7997b09c3040d2b63a1cde37a7c9d5`

    const response = await fetch(url)
    const data = await response.json()

    if (data.status === 'ok') {
      setArticles(prev => prev.concat(data.articles))
    }
  }

  useEffect(() => {
    const qParam = searchParams.get('q') || 'All'
    const langParam = searchParams.get('language') || 'hi'

    setQ(qParam)
    setLanguage(langParam)
    getAPIData(qParam, langParam)
  }, [searchParams])

  return (
    <div className="container-fluid my-3">
      <h5 className="text-center text-capitalize">
        {q} News Articles ({totalResult})
      </h5>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchData}
        hasMore={articles.length < totalResult}
        loader={<h4 className="text-center">Loading...</h4>}
      >
        <div className="row">
          {articles.map((item, index) => (
            <NewsItem
              key={index}
              source={item.source?.name}
              title={item.title}
              description={item.description}
              pic={item.urlToImage}
              url={item.url}
              date={item.publishedAt}
            />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  )
}
