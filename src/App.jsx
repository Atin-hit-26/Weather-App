import { useState } from 'react'

import './App.css'
import Weather from './Components/Weather'
import toast, { Toaster } from 'react-hot-toast';

function App() {
 

  return (
    <>
      <Weather/>
      <Toaster />
    </>
  )
}

export default App
