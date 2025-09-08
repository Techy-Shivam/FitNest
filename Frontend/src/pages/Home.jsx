import React, { useState } from 'react'
import Nav from '../components/Nav'
import Header from '../components/Header'
import ExploreCategory from '../components/EploreCategory'
import Items from '../components/Items'
import Footer from '../components/Footer'

const Home = () => {
  const [category, setcategory] = useState("All")
  return (
    <div className='text-5xl text-red-500'>
        <Nav/>
        <Header/>
        <ExploreCategory  category={category} setcategory={setcategory}/>
        <Items category={category}/>
        <Footer/>
    </div>
  )
}

export default Home