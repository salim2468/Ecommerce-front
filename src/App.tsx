import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header/Header'
import Home from './pages/Home'
import Footer from './components/Footer/Footer'
import ProductPage from './pages/ProductPage'

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<ProductPage/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
