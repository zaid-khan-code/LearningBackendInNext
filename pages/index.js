import Link from 'next/link'
import React from 'react'

const Home = () => {
  return (
    <>
      <h1>WellCome To my website Go to the Posts Page</h1>
      <Link href="/posts"><h2>Go to</h2></Link>
    </>
  )
}

export default Home