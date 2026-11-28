import TopBanner from '@/component/TopBanner'
import Category from '@/component/Category'
import ExploreProducts from '@/component/ExploreProducts'
import Featured from '@/component/Featured'
import FlashSale from '@/component/FlashSale'
import Footer from '@/component/Footer'
import HeroSection from '@/component/HeroSection'
import Music from '@/component/Music'
import Navbar from '@/component/Navbar'
import Products from '@/component/Products'
import React from 'react'

const Home = () => {
  return (
    <>
    
    <HeroSection/>
    <FlashSale/>
    <Category/>
    <Products/>
    <Music/>
    <ExploreProducts/>
    <Featured/>
    

    </>
  )
}

export default Home