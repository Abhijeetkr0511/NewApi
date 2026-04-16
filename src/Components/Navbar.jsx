import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

export default function Navbar() {
  let [languageName,setLanguageName] = useState("Hindi")
  let [search,setSearch] = useState("")
  let [q,setQ] = useState("All")
  let[Language,setLanguage] = useState("hi")
  let [searchParams] = useSearchParams()

  let navigate = useNavigate()

  function postSearch(e){
    e.preventDefault()
    navigate('/q?=${search}&language=${language}')
    setSearch("")
  }
  
  useEffect(()=>{
    (()=>{
      setQ(searchParams.get("q")??"All")
      setLanguage(searchParams?.get("language")??"hi")
    })()
  },[searchParams])
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
      <div className="container-fluid">

        <Link className="navbar-brand" to={"/?q=All&language=${language}"}>NewWeb</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <Link className="nav-link active" aria-current="page" to={"/?q=All&language=${language}"}>All</Link>

            <li className="nav-item"><Link className="nav-link" to={'/?q=All&language=&{language}'}>All</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=cricket&language=&{language}'}>Cricket</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=Education&language=&{language}'}>Education</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=Politics&language=&{language}'}>Politics</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=India&language=&{language}'}>India</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=Food&language=&{language}'}>Food</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=Crime&language=&{language}'}>Crime</Link></li>
            <li className="nav-item"><Link className="nav-link" to={'/?q=StockMarket&language=&{language}'}>StockMarket</Link></li>

            {/* OTHER DROPDOWN */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                Other
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to={'/?q=world&language=${language}'}>World</Link></li>
                <li><Link className="dropdown-item" to={'/?q=soccer&language=${language}'}>Soccer</Link></li>
                <li><Link className="dropdown-item" to={'/?q=Jokes&language=${language}'}>Jokes</Link></li>
              </ul>
            </li>

            {/* LANGUAGE DROPDOWN */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                {languageName}
              </a>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to={'/?q=&{q}&language=en'} onClick={()=>(setLanguageName('English'))}>English</Link></li>
                <li><Link className="dropdown-item" to={'/?q=&{q}&language=hi'} onClick={()=>(setLanguageName('Hindi'))}>Hindi</Link></li>
                <li><Link className="dropdown-item" to={'/?q=&{q}&language=es'} onClick={()=>(setLanguageName('Spanish'))}>Spanish</Link></li>
              </ul>
            </li>

          </ul>

          <form className="d-flex" onSubmit={postSearch}>
            <input className="form-control me-2" onChange={(e)=>setSearch(e.target.value)} value={search} type="search" placeholder="Search" />
            <button className="btn btn-outline-success">Search</button>
          </form>

        </div>
      </div>
    </nav>
  )
}
