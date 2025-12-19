import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { List } from './pages/List'
import { Create } from './pages/Create'
import { Categories } from './pages/Categories'
import { FormCreateProduct } from './components/FormCreateProduct'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/create" element={<Create />} />
          <Route path="/edit/:id" element={<FormCreateProduct />} />
          <Route path="/categorias" element={<Categories />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
