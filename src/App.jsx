import './App.css'
import About from './pages/About'
import Home from './pages/Home'
import Layout from './HOC/Layout'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
      <div className='bg-green-500'>
        <Routes>
          <Route element ={<Layout />}> 


            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
      </div>
  )
}

export default App
