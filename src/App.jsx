import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import NameInput from './components/NameInput'

const Home = () => {
  return <h1>Home Page</h1>
}

const About = () => {
  return <h1>About Page</h1>
}

const Contact = () => {
  return <h1>Contact Page</h1>
}

const App = () => {
  return (
    <BrowserRouter>

      <nav style={{ padding: "10px", display: "flex", gap: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <NameInput />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App