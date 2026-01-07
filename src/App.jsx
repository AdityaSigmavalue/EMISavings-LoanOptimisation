import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { Routes, Route } from "react-router-dom";
import viteLogo from '/vite.svg'
import './App.css'
import EmiOptimisationPage from './pages/EmiOptimisationPage'
import AnalysisResultPage from './pages/AnalysisResultPage';

const App = () => {
  return (
    <>
      <Routes>
        {/* Main input + hero page */}
        <Route path="/" element={<EmiOptimisationPage />} />

        {/* Analysis result page */}
        <Route path="/analysis" element={<AnalysisResultPage />} />
      </Routes>
    </>
  )
}
export default App
