import React from 'react'
import { Routes, Route } from "react-router-dom"
import Weather from '../Pages/Weather'

const Router = () => {
  return (
    <Routes>
      <Route path='/' element={<Weather />} />
    </Routes>
  )
}

export default Router